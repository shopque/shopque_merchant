'use client';
import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { DataTable } from '../../Reusable/table';
import { Button } from '../../Reusable/button';
import Popover from '../../Reusable/AcceptPopOver';
import { requestColumns } from './tableColumn';
import { useDebounceState } from '@/shared/handlers/Custom/DebounceState';
import { GetAllRequests, WithdrawRequest } from '@/shared/apis/Requests/client';
import { TablePagination } from '../../Reusable/TablePagination';
import { FilterDropdown } from '@/shared/handlers/Custom/DropdownMenu';
import Input from '@/shared/handlers/Custom/Input';
import { DateRangePicker } from '../../Reusable/dateRangePicker';
import {
  REQUEST_STATUSES,
  REQUEST_TYPES,
  REQUEST_PRIORITIES,
  canWithdrawRequest,
  getStatusBadge,
} from '@/shared/constants/requestConstants';
import Toaster from '@/shared/handlers/Custom/Toaster';
import styles from './style.module.scss';

export default function RequestsPage({ initialRequests = null }) {
  const router = useRouter();
  const [inputValue, debouncedInputValue, setInputValue] = useDebounceState('', 400);
  const [showPopover, setShowPopover] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [requests, setRequests] = useState(initialRequests?.requests || []);
  console.log('Requests:', requests);
  const [page, setPage] = useState(initialRequests?.pagination?.page || 1);
  const [limit, setLimit] = useState(20);
  const [totalPages, setTotalPages] = useState(initialRequests?.pagination?.pages || 0);
  const [totalCount, setTotalCount] = useState(initialRequests?.pagination?.total || 0);
  const [filters, setFilters] = useState({
    status: '',
    request_type: '',
    priority: '',
    search: '',
  });
  const skipInitialFetchRef = useRef(!!initialRequests);

  // Update filters when input changes
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: debouncedInputValue,
    }));
  }, [debouncedInputValue]);

  useEffect(() => {
    if (!initialRequests) {
      getFilteredData();
    }
  }, []);

  // Fetch filtered data
  async function getFilteredData() {
    const params = {
      page,
      limit,
      ...filters,
    };

    const response = await GetAllRequests(params);

    if (response?.status === 'success' && response?.data) {
      setRequests(response.data.requests);
      setPage(response.data.pagination?.page || 1);
      setTotalPages(response.data.pagination?.pages || 0);
      setTotalCount(response.data.pagination?.total || 0);
    }
  }

  useEffect(() => {
    if (skipInitialFetchRef.current) {
      skipInitialFetchRef.current = false;
      return;
    }
    getFilteredData();
  }, [page, limit, filters]);

  function updateFilter(key, value) {
    setPage(1); // Reset to first page on filter change
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  const handleWithdrawClick = (request) => {
    if (!canWithdrawRequest(request.status)) {
      Toaster({
        type: 'error',
        text: `Cannot withdraw request with status: ${request.status}`,
      });
      return;
    }
    setSelectedRequest(request);
    setShowPopover(true);
  };

  const handleConfirmWithdraw = async (confirmed) => {
    setShowPopover(false);
    if (confirmed) {
      const result = await WithdrawRequest(selectedRequest._id || selectedRequest.id);
      if (result) {
        Toaster({
          type: 'success',
          text: 'Request withdrawn successfully',
        });
        setSelectedRequest(null);
        await getFilteredData();
      } else {
        Toaster({
          type: 'error',
          text: 'Failed to withdraw request',
        });
      }
    }
  };
  const columnsWithActions = requestColumns().map((col) => {
    if (col.header === 'Actions') {
      return {
        ...col,
        cell: (info) => (
          <div className={styles.actionButtons}>
            <Button
              className={styles.viewButton}
              onClick={() =>
                router.push(
                  `/merchant/requests/${info.row.original._id || info.row.original.id}`
                )
              }
            >
              View
            </Button>
            {canWithdrawRequest(info.row.original.status) && (
              <Button
                variant="destructive"
                className={styles.withdrawButton}
                onClick={() => handleWithdrawClick(info.row.original)}
              >
                Withdraw
              </Button>
            )}
          </div>
        ),
      };
    }
    return col;
  });

  return (
    <div className={styles.requestsPage}>
      {/* Header Section */}
      <div className={styles.header}>
        <h1 className={styles.title}>My Requests</h1>
      </div>

      {/* Stats Section */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statsCard} ${styles.statsCardBlue}`}>
          <div className={`${styles.statsCount} ${styles.statsCountBlue}`}>{totalCount}</div>
          <div className={styles.statsLabel}>Total Requests</div>
        </div>
        <div className={`${styles.statsCard} ${styles.statsCardYellow}`}>
          <div className={`${styles.statsCount} ${styles.statsCountYellow}`}>
            {requests.filter((r) => r.status === 'pending').length}
          </div>
          <div className={styles.statsLabel}>Pending</div>
        </div>
        <div className={`${styles.statsCard} ${styles.statsCardGreen}`}>
          <div className={`${styles.statsCount} ${styles.statsCountGreen}`}>
            {requests.filter((r) => r.status === 'approved').length}
          </div>
          <div className={styles.statsLabel}>Approved</div>
        </div>
        <div className={`${styles.statsCard} ${styles.statsCardRed}`}>
          <div className={`${styles.statsCount} ${styles.statsCountRed}`}>
            {requests.filter((r) => r.status === 'rejected').length}
          </div>
          <div className={styles.statsLabel}>Rejected</div>
        </div>
      </div>

      {/* Filter & Search Section */}
      <div className={styles.filterCard}>
        <div className={styles.filterRow}>
          <Input
            type="text"
            placeholder="Search Request ID..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className={styles.searchInput}
          />
          <Button
            onClick={() => setShowFilters(!showFilters)}
            className={styles.filterToggleButton}
            size="lg"
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
        </div>

        {showFilters && (
          <div className={styles.filterGrid}>
            <FilterDropdown
              label="Status"
              options={Object.entries(REQUEST_STATUSES).map(([key, value]) => ({
                label: value.charAt(0).toUpperCase() + value.slice(1),
                value,
              }))}
              value={filters.status}
              onChange={(value) => updateFilter('status', value)}
              clearable={true}
            />

            <FilterDropdown
              label="Request Type"
              options={Object.entries(REQUEST_TYPES).map(([key, value]) => ({
                label: value.replace(/_/g, ' ').toUpperCase(),
                value,
              }))}
              value={filters.request_type}
              onChange={(value) => updateFilter('request_type', value)}
              clearable={true}
            />

            <FilterDropdown
              label="Priority"
              options={Object.entries(REQUEST_PRIORITIES).map(([key, value]) => ({
                label: value.charAt(0).toUpperCase() + value.slice(1),
                value,
              }))}
              value={filters.priority}
              onChange={(value) => updateFilter('priority', value)}
              clearable={true}
            />
          </div>
        )}
      </div>

      {/* Table Section */}
      <div className={styles.tableCard}>
        {requests && requests.length > 0 ? (
          <>
            <DataTable columns={columnsWithActions} data={requests} />

            {/* Pagination */}
            <div className={styles.paginationRow}>
              <TablePagination
                page={page}
                limit={limit}
                totalCount={totalCount}
                totalPages={totalPages}
                onPageChange={setPage}
                onLimitChange={setLimit}
              />
            </div>
          </>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📭</div>
            <p className={styles.emptyText}>No requests found</p>
          </div>
        )}
      </div>

      {/* Withdraw Confirmation Popover */}
      <Popover
        isOpen={showPopover}
        onClose={() => setShowPopover(false)}
        screens={[
          {
            text: 'Are you sure you want to withdraw this request? This action cannot be undone.',
            buttons: { yes: 'Yes, Withdraw', no: 'Cancel' },
          },
        ]}
        onSubmit={handleConfirmWithdraw}
      />
    </div>
  );
}
