'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DataTable } from '../../Reusable/table';
import { Button } from '../../Reusable/button';
import Popover from '../../Reusable/AcceptPopOver';
import { useRouter } from 'next/navigation';
import { productColumns } from './tableColumn';
import { ArrowDownIcon, ArrowUpIcon } from '@/assets/reactIcons';
import { useDebounceState } from '@/shared/handlers/Custom/DebounceState';
import { fetchAllPages } from '@/shared/handlers/helperFunctions/fetchAllPages';
import { exportEnquiriesToExcel } from '@/shared/handlers/helperFunctions/exportExcelFile';
import { TablePagination } from '../../Reusable/TablePagination';
import { FilterDropdown } from '@/shared/handlers/Custom/DropdownMenu';
import Input from '@/shared/handlers/Custom/Input';
import { DateRangePicker } from '../../Reusable/dateRangePicker';
import { getAllProductsParams, objectToQueryString } from '@/shared/utils';
import { DeleteAccount, DeleteProductById, GetAllProductsData } from '@/shared/apis/Products/client';
import { GetAllUsers } from '@/shared/apis/Users/client';
import styles from './style.module.scss';

export default function ProductsPage({ products: initialProducts }) {
    const router = useRouter();
    const [inputValue, debouncedInputValue, setInputValue] = useDebounceState('', 400);
    const [showPopover, setShowPopover] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [exportbuttonLoading, setExportButtonLoading] = useState(false);
    const [products, setProducts] = useState(initialProducts?.products || []);
    const [page, setPage] = useState(initialProducts?.pageNo || 1);
    const [limit, setLimit] = useState(20);
    const [totalPages, setTotalPages] = useState(initialProducts?.totalPages || 0);
    const [totalCount, setTotalCount] = useState(initialProducts?.totalResults || 0);
    const [filters, setFilters] = useState({});
    let countRef = useRef(0);

    useEffect(() => {
        setFilters((prev) => ({
            ...prev,
            search: debouncedInputValue,
        }));
    }, [debouncedInputValue]);

    async function getFilteredData() {
        const response = await GetAllProductsData({search: filters?.search, page, limit });

        if(response?.status === "success"){
            setProducts(response?.data?.products)
            setPage(response?.data?.pageNo)
            setTotalPages(response?.data?.totalPages)
            setTotalCount(response?.data?.totalResults)
        }
    }

    useEffect(() => {
        if (countRef.current > 2) {
            getFilteredData();
        } else {
            countRef.current += 1;
        }
    }, [page, limit, filters]);

    function updateFilter(key, value) {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }));
    }

    const handleDeleteClick = (product) => {
        setSelectedProduct(product);
        setShowPopover(true);
    };
    const handleConfirmDelete = async (confirmed) => {
        setShowPopover(false);
        if (confirmed) {
            const deleteResult = await DeleteProductById(selectedProduct._id);
            if(!deleteResult) return;
            setSelectedProduct(null);
            const newProducts = await GetAllProductsData({search:inputValue, page, limit});

            if ( newProducts?.data?.products && Array.isArray(newProducts.data.products)) {
                setProducts(newProducts.data.products);
            }
        }
    };

    async function exportAllEnquiries() {
        try {
            setExportButtonLoading(true);

            const today = new Date();
            const formattedDate = today.toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
            const filename = `export_products_${formattedDate}.xlsx`;

            const allData = await fetchAllPages({ filters: filters});
            exportEnquiriesToExcel(allData, filename);

            setExportButtonLoading(false);
        } catch (error) {
            setExportButtonLoading(false);
            console.error('Error exporting enquiries:', error);
        }
    }

    function handleSearch(val) {
        // updateFilter('search', '');
        setInputValue(val);
    }

    const paginationData = (page, limit, dataLength, totalCount) => {
        return dataLength > 0
            ? `${(page - 1) * limit + 1}-${dataLength > page * limit ? dataLength : totalCount < page * limit ? totalCount : page * limit} of ${totalCount}`
            : '0-0 of 0';
    };

    const UpdatedColumns = productColumns(page, limit).map((col) => {
        if (col.header === 'Delete') {
            return {
                ...col,
                cell: (info) => (
                    <Button
                        variant="destructive"
                        onClick={() => handleDeleteClick(info.row.original)}
                    >
                        Delete
                    </Button>
                ),
            };
        }
        if (col.header === 'Update') {
            return {
                ...col,
                cell: (info) => (
                    <div className={styles.updateActionRow}>
                        <Button
                            className={styles.updateButton}
                            onClick={() => router.push(`/merchant/requests/create?product_id=${info.row.original._id}`)}
                        >
                            Request Update
                        </Button>
                    </div>
                ),
            };
        }
        return col;
    });

    return (
        <div>
            <div className={styles.actionRow}>
                <Button href="/merchant/products/create" size="md">
                    Add New Item
                </Button>
                <Button
                    onClick={() => {
                        exportAllEnquiries();
                    }}
                    size="md"
                    disabled={exportbuttonLoading || products.length === 0}
                >
                    Download
                </Button>
            </div>

            {/* Filters Responsive Dropdown */}
            <div className={styles.filtersToggle}>
                <button
                    type="button"
                    onClick={() => setShowFilters((prev) => !prev)}
                    className={styles.toggleButton}
                >
                    Filters
                    {showFilters ? (
                        <ArrowUpIcon className={styles.toggleIcon} />
                    ) : (
                        <ArrowDownIcon className={styles.toggleIcon} />
                    )}
                </button>
            </div>

            {/* Filters Container */}
            <div
                className={`${styles.filtersContainer} ${showFilters ? styles.filtersShown : styles.filtersHidden}`}
            >
                {/* Search */}
                <div className={styles.searchGroup}>
                    <label className={styles.searchLabel}>Search</label>
                    <Input
                        type="search"
                        placeholder="Search by Title, Slug, Category, Sub Category, Type"
                        className={styles.searchInput}
                        value={inputValue}
                        onChange={(e) => handleSearch(e.target.value)}
                    />
                </div>

                {/* Range Picker removed */}
            </div>

            <DataTable columns={UpdatedColumns} data={products} />

            <div className={styles.footerRow}>
                <div className={styles.footerLeft}>
                    <div className={styles.rowsGroup}>
                        <p className={styles.rowsLabel}>Rows per page</p>
                        <div className={styles.rowsDropdown}>
                            <FilterDropdown
                                value={limit.toString()}
                                options={[20, 50, 100].map((n) => ({
                                    label: n.toString(),
                                    value: n.toString(),
                                }))}
                                onValueChange={(val) => {
                                    const num = parseInt(val, 10);
                                    if (!isNaN(num)) {
                                        setLimit(num);
                                        setPage(1);
                                    }
                                }}
                                ClassName={styles.dropdownGap}
                            />
                        </div>
                    </div>
                    <div className={styles.paginationText}>
                        {paginationData(page, limit, products.length, totalCount)}
                    </div>
                </div>
                <div className={styles.paginationWrapper}>
                    <TablePagination
                        page={page}
                        totalPages={totalPages}
                        setPage={setPage}
                        showPageNumber={false}
                        variant="ghost"
                    />
                </div>
            </div>
            <Popover
                isOpen={showPopover}
                onClose={() => setShowPopover(false)}
                screens={[
                    {
                        text: 'Are you sure you want to delete this inventory item?',
                        buttons: { yes: 'Yes', no: 'No' },
                    },
                ]}
                onSubmit={handleConfirmDelete}
            />
        </div>
    );
}
