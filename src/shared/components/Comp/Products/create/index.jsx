'use client';
import MultiStepForm from '@/shared/components/Reusable/MultiStepForm';
import Toaster from '@/shared/handlers/Custom/Toaster';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import * as Yup from 'yup';
import {
    categories,
    filterData,
    getDynamicSizes,
    kidsSizes,
    menSizes,
    productFeatures,
    subCategories,
    womenSizes,
} from '@/shared/constants/content';
import { CreateProductDetails, UpdateProductDetails } from '@/shared/apis/Products/client';
import ColorImageUploadModal from '@/shared/components/Reusable/ColorImageUploadModal';
import SizeStockModal from '@/shared/components/Reusable/SizeStockModal';
import styles from './style.module.scss';

export default function CreateProduct({ isUpdating = false, id = null, data = null }) {
    const router = useRouter();
    const [modalData, setModalData] = useState(
        isUpdating ? initializeUpdateModalData() : {}
    );

    // Initialize modal data for update mode with existing product data
    function initializeUpdateModalData() {
        const modal = {};
        if (data?.product?.colors && Array.isArray(data?.product?.colors)) {
            modal.colors = data?.product?.colors.reduce((acc, color) => {
                acc[color.color] = color;
                return acc;
            }, {});
        }
        if (data?.product?.sizeStock && Array.isArray(data?.product?.sizeStock)) {
            modal.sizeStock = data?.product?.sizeStock.reduce((acc, size) => {
                acc[size.size] = size;
                return acc;
            }, {});
        }
        return modal;
    }

    const handleModalConfirm = (value, data, fieldName) => {
        // Generic handler for all modal confirmations
        if (fieldName === 'colors') {
            const colorOptions = filterData.find((f) => f.title === 'Color')?.options || [];
            const colorOption = colorOptions.find(
                (opt) => (typeof opt === 'string' ? opt : opt.color) === value
            );
            const colorCode = typeof colorOption === 'string' ? colorOption : colorOption?.code;
            
            // Merge new color data with existing colors (for update mode)
            setModalData({
                ...modalData,
                [fieldName]: {
                    ...(modalData[fieldName] || {}),
                    [value]: {
                        color: value,
                        code: colorCode || '#000000',
                        colorProductImages: data,
                        colorProductThumbnail: data[0],
                    },
                },
            });
        } else if (fieldName === 'sizeStock') {
            // Merge new size stock data with existing sizes (for update mode)
            setModalData({
                ...modalData,
                [fieldName]: {
                    ...(modalData[fieldName] || {}),
                    [value]: data,
                },
            });
        } else {
            setModalData({
                ...modalData,
                [fieldName]: {
                    ...(modalData[fieldName] || {}),
                    [value]: data,
                },
            });
        }
    };

    const steps = [
        {
            title: 'Basic Info',
            fields: [
                { name: 'title', type: 'text', placeholder: 'Enter Item Title', ...(isUpdating && { disabled: true }) },
                { name: 'price', type: 'number', placeholder: 'Enter Price' },
                { name: 'description', type: 'textarea', placeholder: 'Enter Description' },
                {
                    name: 'category',
                    type: 'select',
                    placeholder: 'Select Category',
                    options: categories,
                    ...(isUpdating && { disabled: true }),
                },
                {
                    name: 'subCategory',
                    type: 'select',
                    placeholder: 'Select Sub Category',
                    ...(isUpdating && { disabled: true }),
                    options: (formValues) => {
                        const cat = formValues.category;
                        return cat ? subCategories[cat.toLowerCase()].map((s) => s.subCategory) : [];
                    },
                },
                {
                    name: 'type',
                    type: 'select',
                    placeholder: 'Select Type',
                    ...(isUpdating && { disabled: true }),
                    options: (formValues) => {
                        const category = formValues.category;
                        const subCategory = formValues.subCategory;
                        if (!category || !subCategory) return [];
                        const match = subCategories[category.toLowerCase()].find(
                            (s) => s.subCategory === subCategory
                        );
                        return match ? match.types : [];
                    },
                },
            ],
            validationSchema: Yup.object({
                title: Yup.string().required('Title is required'),
                price: Yup.number().required('Price is required'),
                description: Yup.string().required('Description is required'),
                category: Yup.string().required('Category is required'),
                subCategory: Yup.string().required('SubCategory is required'),
                type: Yup.string().optional(),
            }),
            nextButtonText: 'Next',
        },
        {
            title: 'Stock & Variants',
            fields: [
                {
                    name: 'sizeStock',
                    type: 'multiselect',
                    placeholder: 'select sizes',
                    multiSelect: true,
                    options: (formValues) => {
                        const category = formValues.category;
                        const subCategory = formValues.subCategory;
                        if (!category || !subCategory) return [];
                        const match = getDynamicSizes(category, subCategory);
                        return match || [];
                    },
                    modalConfig: {
                        component: <SizeStockModal />,
                    },
                },
                {
                    name: 'colors',
                    type: 'multiselect',
                    placeholder: 'select colors',
                    multiSelect: true,
                    options: filterData.find((f) => f.title === 'Color')?.options || [],
                    // Pass ColorImageUploadModal component here
                    modalConfig: {
                        component: <ColorImageUploadModal />,
                    },
                    // Custom option display with color swatches
                    optionDisplay: {
                        render: (opt) => {
                            const optLabel = typeof opt === 'string' ? opt : opt.color;
                            const optCode = typeof opt === 'string' ? opt : opt.code;
                            return (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    {optCode && (
                                        <span 
                                            style={{
                                                display: 'inline-block',
                                                width: '16px',
                                                height: '16px',
                                                borderRadius: '3px',
                                                backgroundColor: optCode,
                                                border: '1px solid #ccc',
                                            }}
                                        />
                                    )}
                                    {optLabel}
                                </div>
                            );
                        }
                    },
                },
                {
                    name: 'material',
                    type: 'multiselect',
                    placeholder: 'select Materials',
                    multiSelect: true,
                    options: filterData.find((f) => f.title === 'Material')?.options || [],
                    ...(isUpdating && { disabled: true })
                },
                { name: 'discountPercentage', type: 'number', placeholder: 'Discount % (optional)' },
            ],
            validationSchema: Yup.object({
                sizes: Yup.array().min(1, 'Select at least one size'),
                colors: Yup.array().min(1, 'Select at least one color'),
                material: Yup.array().min(1, 'Select at least one material'),
            }),
            nextButtonText: 'Next',
        },
        {
            title: 'Additional Details',
            fields: [
                { name: 'tags', type: 'tags', placeholder: 'Enter tags' },
                {
                    name: 'features',
                    type: 'multiselect',
                    multiSelect: true,
                    placeholder: 'Select Features',
                    options: productFeatures,
                },
                { name: 'weight', type: 'number', placeholder: 'Weight in grams' },
                { name: 'dimensions.width', type: 'number', placeholder: 'Width (cm)' },
                { name: 'dimensions.height', type: 'number', placeholder: 'Height (cm)' },
                { name: 'dimensions.depth', type: 'number', placeholder: 'Depth (cm)' },
                { name: 'returnPolicy', type: 'text', placeholder: 'Return Policy (optional)' },
                {
                    name: 'minimumOrderQuantity',
                    type: 'number',
                    placeholder: 'Minimum Order Quantity (optional)',
                },
                { name: 'barcode', type: 'text', placeholder: 'Barcode (optional)' },
            ],
            validationSchema: Yup.object({
                // tags: Yup.array().min(1, 'At least one tag must be specified').required('Tags are required'),
                weight: Yup.number().required('Weight is required'),
                dimensions: Yup.object({
                    width: Yup.number().required('Width required'),
                    height: Yup.number().required('Height required'),
                    depth: Yup.number().required('Depth required'),
                }),
            }),
            submitButtonText: isUpdating ? 'Update Item' : 'Add Item',
        },
    ];

    const onSubmit = async (formData) => {
        try {
            let colorsArray = [];
            let sizeStockArray = [];

            if (isUpdating) {
                // Update mode: combine existing data with new/modified data
                // Get colors array - combines existing colors with any new/updated ones
                if (Object.keys(modalData.colors || {}).length > 0) {
                    // Use modalData colors which include both existing and new colors
                    colorsArray = Object.values(modalData.colors || {});
                } else if (Array.isArray(formData.colors) && formData.colors.length > 0) {
                    // Fallback to formData colors if no modal data
                    colorsArray = formData.colors.map(colorName => {
                        // Try to find in existing product colors
                        const existing = data?.product?.colors?.find(c => c.color === colorName);
                        return existing || { color: colorName, code: '#000000', colorProductImages: [], colorProductThumbnail: '' };
                    });
                } else {
                    // Keep existing colors if nothing changed
                    colorsArray = data?.product?.colors || [];
                }
                
                // Get sizeStock array - combines existing sizes with any new/updated ones
                if (Object.keys(modalData.sizeStock || {}).length > 0) {
                    // Use modalData sizeStock which include both existing and new sizes
                    sizeStockArray = Object.values(modalData.sizeStock || {});
                } else if (Array.isArray(formData.sizeStock) && formData.sizeStock.length > 0) {
                    // Fallback to formData sizeStock if no modal data
                    sizeStockArray = formData.sizeStock.map(sizeName => {
                        // Try to find in existing product sizeStock
                        const existing = data?.product?.sizeStock?.find(s => s.size === sizeName);
                        return existing || { size: sizeName, stock: 0 };
                    });
                } else {
                    // Keep existing sizeStock if nothing changed
                    sizeStockArray = data?.product?.sizeStock || [];
                }
            } else {
                // Create mode: use only modal data (no existing data to preserve)
                colorsArray = modalData.colors ? Object.values(modalData.colors) : [];
                sizeStockArray = modalData.sizeStock ? Object.values(modalData.sizeStock) : [];
            }
            
            // Create payload with transformed data
            const payload = {
                ...formData,
                sizeStock: sizeStockArray,
                colors: colorsArray,
            };
            
            // Call appropriate API based on mode
            const response = isUpdating
                ? await UpdateProductDetails({ id, data: payload })
                : await CreateProductDetails({ data: payload });

            if (response.success) {
                // Toast is already shown in API functions
                router.push('/merchant/products');
            } else {
                // Error toast is already shown in API functions
                console.error(isUpdating ? 'Product update failed:' : 'Product creation failed:', response.message);
            }
        } catch (err) {
            Toaster({ type: 'error', text: `${err.message}` });
            console.error(err);
        }
    };

    return (
        <div className={styles.bodyWrapper}>
            <MultiStepForm
                title={isUpdating ? 'Update Product' : 'Create New Product'}
                steps={steps}
                defaultValues={isUpdating ? {
                    title: data?.product?.title || '',
                    price: data?.product?.price || '',
                    description: data?.product?.description || '',
                    category: data?.product?.category || '',
                    subCategory: data?.product?.subCategory || '',
                    type: data?.product?.type || '',
                    sizeStock: data?.product?.sizeStock?.map((s) => s.size) || [],
                    colors: data?.product?.colors?.map((c) => c.color) || [],
                    material: data?.product?.material || [],
                    tags: data?.product?.tags || [],
                    features: data?.product?.features || [],
                    weight: data?.product?.weight || '',
                    dimensions: { 
                        width: data?.product?.dimensions?.width || '', 
                        height: data?.product?.dimensions?.height || '', 
                        depth: data?.product?.dimensions?.depth || '' 
                    },
                    returnPolicy: data?.product?.returnPolicy || '',
                    minimumOrderQuantity: data?.product?.minimumOrderQuantity || '',
                    barcode: data?.product?.barcode || '',
                    discountPercentage: data?.product?.discountPercentage || '',
                    isDeleted: data?.product?.isDeleted || 'false',
                } : {
                    description: '',
                    category: '',
                    subCategory: '',
                    type: '',
                    sizeStock: [],
                    colors: [],
                    material: [],
                    tags: [],
                    features: [],
                    weight: '',
                    dimensions: { width: '', height: '', depth: '' },
                    returnPolicy: '',
                    minimumOrderQuantity: '',
                    barcode: '',
                }}
                onFinish={(data) => {
                    onSubmit(data);
                }}
                onModalConfirm={handleModalConfirm}
            />
        </div>
    );
}
