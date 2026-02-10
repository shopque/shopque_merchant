'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../../../Reusable/button';
import Input from '@/shared/handlers/Custom/Input';
import Toaster from '@/shared/handlers/Custom/Toaster';
import { CreateInventoryUpdateRequest } from '@/shared/apis/Requests/client';
import {
  REQUEST_PRIORITIES,
  REQUEST_TYPE_INFO,
} from '@/shared/constants/requestConstants';
import styles from './style.module.scss';

export default function UpdateRequestForm({ product, isUpdating = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: product?.title || '',
    price: product?.price || '',
    description: product?.description || '',
    category: product?.category || '',
    subCategory: product?.subCategory || '',
    type: product?.type || '',
    discountPercentage: product?.discountPercentage || '',
    availabilityStatus: product?.availabilityStatus || 'in_stock',
    colors: product?.colors || [],
    sizeStock: product?.sizeStock || [],
    priority: 'medium',
    notes: '',
  });

  const [selectedFields, setSelectedFields] = useState(new Set());

  const handleFieldChange = (e) => {
    const { name, value, checked } = e.target;

    if (e.target.type === 'checkbox') {
      const newSet = new Set(selectedFields);
      if (checked) {
        newSet.add(name);
      } else {
        newSet.delete(name);
      }
      setSelectedFields(newSet);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedFields.size === 0) {
      Toaster({
        type: 'error',
        text: 'Please select at least one field to update',
      });
      return;
    }

    setLoading(true);

    // Prepare request data with only selected fields
    const requestData = {
      product_id: product._id,
      priority: formData.priority,
      notes: formData.notes,
    };

    // Add only selected fields to request
    selectedFields.forEach((field) => {
      requestData[field] = formData[field];
    });

    const result = await CreateInventoryUpdateRequest(requestData);

    setLoading(false);

    if (result && result.status === 'success') {
      Toaster({
        type: 'success',
        text: 'Inventory update request created successfully',
      });
      setTimeout(() => {
        router.push(`/merchant/requests/${result.data.id}`);
      }, 1500);
    }
  };

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Request Inventory Update</h1>
        <p className={styles.subtitle}>
          Select the fields you want to update. Your changes will require admin approval.
        </p>
      </div>

      {/* Current Product Info */}
      <div className={styles.productInfo}>
        <p className={styles.productInfoLabel}>Current Product</p>
        <p className={styles.productInfoTitle}>{product?.title}</p>
        <p className={styles.productInfoSku}>SKU: {product?._id}</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        {/* Basic Information Section */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Basic Information</h2>

          {/* Title */}
          <div className={styles.fieldRow}>
            <div className={styles.fieldMain}>
              <label className={styles.label}>
                Product Title
              </label>
              <Input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleFieldChange}
                placeholder="Enter product title"
                disabled
                className={styles.inputDisabled}
              />
              <p className={styles.inputNote}>Current: {product?.title}</p>
            </div>
            <div className={styles.checkboxColumn}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="title"
                  checked={selectedFields.has('title')}
                  onChange={handleFieldChange}
                  className={styles.checkbox}
                  disabled
                />
                <span className={styles.checkboxText}>Update</span>
              </label>
            </div>
          </div>

          {/* Price */}
          <div className={styles.fieldRow}>
            <div className={styles.fieldMain}>
              <label className={styles.label}>
                Price (₹)
              </label>
              <Input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleFieldChange}
                placeholder="Enter price"
                step="0.01"
              />
              <p className={styles.inputNote}>Current: ₹{product?.price}</p>
            </div>
            <div className={styles.checkboxColumn}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="price"
                  checked={selectedFields.has('price')}
                  onChange={handleFieldChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Update</span>
              </label>
            </div>
          </div>

          {/* Description */}
          <div className={styles.fieldRow}>
            <div className={styles.fieldMain}>
              <label className={styles.label}>
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleFieldChange}
                placeholder="Enter product description"
                rows="3"
                className={styles.textarea}
              />
              <p className={styles.inputNote}>
                Current: {product?.description?.substring(0, 50)}...
              </p>
            </div>
            <div className={styles.checkboxColumnTop}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="description"
                  checked={selectedFields.has('description')}
                  onChange={handleFieldChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Update</span>
              </label>
            </div>
          </div>

          {/* Discount */}
          <div className={styles.fieldRow}>
            <div className={styles.fieldMain}>
              <label className={styles.label}>
                Discount (%)
              </label>
              <Input
                type="number"
                name="discountPercentage"
                value={formData.discountPercentage}
                onChange={handleFieldChange}
                placeholder="Enter discount percentage"
                min="0"
                max="100"
              />
              <p className={styles.inputNote}>
                Current: {product?.discountPercentage}%
              </p>
            </div>
            <div className={styles.checkboxColumn}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="discountPercentage"
                  checked={selectedFields.has('discountPercentage')}
                  onChange={handleFieldChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Update</span>
              </label>
            </div>
          </div>
        </div>

        {/* Categorization Section */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Categorization</h2>

          {/* Category */}
          <div className={styles.fieldRow}>
            <div className={styles.fieldMain}>
              <label className={styles.label}>
                Category
              </label>
              <Input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleFieldChange}
                placeholder="Enter category"
              />
              <p className={styles.inputNote}>Current: {product?.category}</p>
            </div>
            <div className={styles.checkboxColumn}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="category"
                  checked={selectedFields.has('category')}
                  onChange={handleFieldChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Update</span>
              </label>
            </div>
          </div>

          {/* Sub Category */}
          <div className={styles.fieldRow}>
            <div className={styles.fieldMain}>
              <label className={styles.label}>
                Sub Category
              </label>
              <Input
                type="text"
                name="subCategory"
                value={formData.subCategory}
                onChange={handleFieldChange}
                placeholder="Enter sub category"
              />
              <p className={styles.inputNote}>
                Current: {product?.subCategory}
              </p>
            </div>
            <div className={styles.checkboxColumn}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="subCategory"
                  checked={selectedFields.has('subCategory')}
                  onChange={handleFieldChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Update</span>
              </label>
            </div>
          </div>

          {/* Type */}
          <div className={styles.fieldRow}>
            <div className={styles.fieldMain}>
              <label className={styles.label}>
                Type
              </label>
              <Input
                type="text"
                name="type"
                value={formData.type}
                onChange={handleFieldChange}
                placeholder="Enter type"
              />
              <p className={styles.inputNote}>Current: {product?.type}</p>
            </div>
            <div className={styles.checkboxColumn}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="type"
                  checked={selectedFields.has('type')}
                  onChange={handleFieldChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Update</span>
              </label>
            </div>
          </div>

          {/* Availability Status */}
          <div className={styles.fieldRow}>
            <div className={styles.fieldMain}>
              <label className={styles.label}>
                Availability Status
              </label>
              <select
                name="availabilityStatus"
                value={formData.availabilityStatus}
                onChange={handleFieldChange}
                className={styles.select}
              >
                <option value="in_stock">In Stock</option>
                <option value="out_of_stock">Out of Stock</option>
                <option value="discontinued">Discontinued</option>
              </select>
              <p className={styles.inputNote}>
                Current: {product?.availabilityStatus}
              </p>
            </div>
            <div className={styles.checkboxColumn}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="availabilityStatus"
                  checked={selectedFields.has('availabilityStatus')}
                  onChange={handleFieldChange}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Update</span>
              </label>
            </div>
          </div>
        </div>

        {/* Priority & Notes Section */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Additional Information</h2>

          {/* Priority */}
          <div className={styles.fieldMain}>
            <label className={styles.label}>
              Request Priority
            </label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleFieldChange}
              className={styles.select}
            >
              {Object.entries(REQUEST_PRIORITIES).map(([key, value]) => (
                <option key={value} value={value}>
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </option>
              ))}
            </select>
            <p className={styles.priorityHint}>
              Higher priority requests are reviewed faster
            </p>
          </div>

          {/* Notes */}
          <div className={styles.fieldMain}>
            <label className={styles.label}>
              Notes (Optional)
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleFieldChange}
              placeholder="Add any additional context or notes for the admin..."
              rows="4"
              className={styles.textarea}
            />
            <p className={styles.notesHint}>Maximum 1000 characters</p>
          </div>
        </div>

        {/* Selected Fields Summary */}
        <div className={styles.selectedSummary}>
          <p className={styles.selectedTitle}>
            Fields Selected for Update ({selectedFields.size}):
          </p>
          {selectedFields.size > 0 ? (
            <div className={styles.selectedList}>
              {Array.from(selectedFields).map((field) => (
                <span
                  key={field}
                  className={styles.selectedChip}
                >
                  {field}
                </span>
              ))}
            </div>
          ) : (
            <p className={styles.selectedEmpty}>No fields selected yet</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className={styles.actionRow}>
          <Button
            type="submit"
            disabled={loading || selectedFields.size === 0}
            className={styles.submitButton}
            size="lg"
          >
            {loading ? 'Creating Request...' : 'Create Update Request'}
          </Button>
          <Button
            type="button"
            onClick={() => router.back()}
            className={styles.cancelButton}
            size="lg"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
