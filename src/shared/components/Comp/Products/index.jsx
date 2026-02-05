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
                    <Button
                        className="bg-blue-600 hover:bg-blue-800"
                        onClick={() => router.push(`/merchant/products/${info.row.original._id}/update`)}
                    >
                        Update
                    </Button>
                ),
            };
        }
        return col;
    });

    return (
        <div>
            <div className="flex justify-end !pr-6 !mb-4 gap-4">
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
            <div className="lg:hidden">
                <button
                    type="button"
                    onClick={() => setShowFilters((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-md border border-gray-300 !mb-2 !px-4 !py-2 text-sm font-medium text-gray-700"
                >
                    Filters
                    {showFilters ? (
                        <ArrowUpIcon className="h-5 w-5" />
                    ) : (
                        <ArrowDownIcon className="h-5 w-5" />
                    )}
                </button>
            </div>

            {/* Filters Container */}
            <div
                className={`flex flex-col gap-4 rounded-[0.5rem] border border-[#e2e8f0] !px-4 !pt-2 !mb-4 sm:flex-row ${showFilters ? 'block' : 'hidden'} lg:flex`}
            >
                {/* Search */}
                <div className="relative flex-1">
                    <label className="text-md font-bold">Search</label>
                    <Input
                        type="search"
                        placeholder="Search by Title, Slug, Category, Sub Category, Type"
                        className="!mt-2"
                        value={inputValue}
                        onChange={(e) => handleSearch(e.target.value)}
                    />
                </div>

                {/* Range Picker */}
                {/* <div className="relative flex-1">
                    <label className="text-md font-bold">Select Date</label>
                    <DateRangePicker
                        value={{
                            from: filters['travelDateFrom']
                                ? new Date(filters['travelDateFrom'])
                                : undefined,
                            to: filters['travelDateTo']
                                ? new Date(filters['travelDateTo'])
                                : undefined,
                        }}
                        onChange={(e) => {
                            updateFilter(
                                'travelDateFrom',
                                e?.from ? format(e.from, 'yyyy-MM-dd') : ''
                            );
                            updateFilter('travelDateTo', e?.to ? format(e.to, 'yyyy-MM-dd') : '');
                        }}
                        buttonClassName="!h-[43px] !w-full !justify-between"
                    />
                </div> */}
            </div>

            <DataTable columns={UpdatedColumns} data={products} />

            <div className="flex flex-col justify-between !mt-4 lg:flex-row lg:items-center">
                <div className="flex items-center justify-center gap-4">
                    <div className="flex items-center gap-2">
                        <p className="text-nowrap">Rows per page</p>
                        <div className="max-w-20">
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
                                ClassName="gap-2"
                            />
                        </div>
                    </div>
                    <div className="text-sm text-[#64748B]">
                        {paginationData(page, limit, products.length, totalCount)}
                    </div>
                </div>
                <div className="mx-auto max-w-[500px] lg:mx-0">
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
