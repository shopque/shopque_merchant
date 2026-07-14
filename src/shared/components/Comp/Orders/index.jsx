'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DataTable } from '../../Reusable/table';
import { Button } from '../../Reusable/button';
import Input from '@/shared/handlers/Custom/Input';
import { FilterDropdown } from '@/shared/handlers/Custom/DropdownMenu';
import { TablePagination } from '../../Reusable/TablePagination';
import { ArrowDownIcon, ArrowUpIcon } from '@/assets/reactIcons';
import { GetMerchantOrders, TrackShipmentForMerchant } from '@/shared/apis/Orders/client';
import styles from './style.module.scss';

const SHIPMENT_FILTERS = [
  { label: 'All', value: '' },
  { label: 'Processing', value: 'Processing' },
  { label: 'Pickup Scheduled', value: 'Pickup Scheduled' },
  { label: 'Manifested', value: 'Manifested' },
  { label: 'Dispatched', value: 'Dispatched' },
  { label: 'In Transit', value: 'In Transit' },
  { label: 'Out for Delivery', value: 'Out for Delivery' },
  { label: 'Delivered', value: 'Delivered' },
  { label: 'NDR', value: 'NDR' },
  { label: 'RTO Initiated', value: 'RTO Initiated' },
  { label: 'Returned', value: 'Returned' },
  { label: 'Cancelled', value: 'Cancelled' },
];

function shipmentClass(status) {
  if (!status) return styles.chipMuted;
  const s = status.toLowerCase();
  if (s === 'delivered') return styles.chipSuccess;
  if (s === 'cancelled' || s === 'returned' || s === 'rto initiated') return styles.chipDanger;
  if (s === 'ndr') return styles.chipWarn;
  if (s === 'out for delivery' || s === 'in transit' || s === 'dispatched') return styles.chipInfo;
  return styles.chipMuted;
}

function paymentClass(status) {
  if (!status) return styles.chipMuted;
  const s = status.toLowerCase();
  if (s === 'completed') return styles.chipSuccess;
  if (s === 'verified') return styles.chipInfo;
  if (s === 'failed') return styles.chipDanger;
  return styles.chipWarn;
}

export default function OrdersPage({ orders: initialOrders }) {
  const [rows, setRows] = useState(initialOrders?.orders || []);
  const [page, setPage] = useState(initialOrders?.pageNo || 1);
  const [limit, setLimit] = useState(20);
  const [totalPages, setTotalPages] = useState(initialOrders?.totalPages || 0);
  const [totalCount, setTotalCount] = useState(initialOrders?.totalResults || 0);
  const [showFilters, setShowFilters] = useState(true);
  const [search, setSearch] = useState('');
  const [shipmentStatus, setShipmentStatus] = useState('');
  const [detailOrder, setDetailOrder] = useState(null);
  const countRef = useRef(0);

  const fetchFiltered = async () => {
    const isLikelyOrderId = Boolean(search) && /^[0-9a-fA-F]{24}$/.test(search.trim());
    const params = {
      page,
      limit,
      ...(isLikelyOrderId && { orderId: search.trim() }),
      ...(shipmentStatus && { shipmentStatus }),
    };
    const data = await GetMerchantOrders(params);
    if (data?.status === 'success') {
      setRows(data.orders || []);
      setTotalPages(data.totalPages || 0);
      setTotalCount(data.totalResults || 0);
    }
  };

  useEffect(() => {
    if (countRef.current > 0) fetchFiltered();
    else countRef.current += 1;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, search, shipmentStatus]);

  const paginationText = (p, l, len, tot) =>
    len > 0 ? `${(p - 1) * l + 1}-${Math.min(p * l, tot)} of ${tot}` : '0-0 of 0';

  const columns = useMemo(
    () => [
      {
        header: 'Order ID',
        accessorFn: (r) => r._id,
        cell: (info) => (
          <span className={styles.mono} data-testid={`merchant-order-id-${info.getValue()}`}>
            #{String(info.getValue()).slice(-10)}
          </span>
        ),
      },
      {
        header: 'Items (mine)',
        accessorFn: (r) => r.myItems || [],
        cell: (info) => {
          const items = info.getValue() || [];
          if (!items.length) return <span className={styles.dim}>—</span>;
          const first = items[0];
          const extra = items.length - 1;
          return (
            <div className={styles.itemsCell}>
              <div className={styles.itemsMain}>
                <strong className={styles.truncate}>{first.title || 'Product'}</strong>
                {extra > 0 && <span className={styles.dim}> +{extra} more</span>}
              </div>
              <span className={styles.dim}>Qty {items.reduce((s, i) => s + (i.quantity || 0), 0)}</span>
            </div>
          );
        },
      },
      {
        header: 'My Subtotal',
        accessorKey: 'myItemsTotal',
        cell: (info) => `₹${Number(info.getValue() || 0).toFixed(2)}`,
      },
      {
        header: 'Payment',
        accessorKey: 'paymentStatus',
        cell: (info) => (
          <span className={`${styles.chip} ${paymentClass(info.getValue())}`}>
            {info.getValue() || 'Pending'}
          </span>
        ),
      },
      {
        header: 'Shipment',
        accessorKey: 'shipmentStatus',
        cell: (info) => {
          const v = info.getValue();
          return v ? (
            <span className={`${styles.chip} ${shipmentClass(v)}`}>{v}</span>
          ) : (
            <span className={styles.dim}>—</span>
          );
        },
      },
      {
        header: 'Ship To',
        accessorFn: (r) => r.shipTo || {},
        cell: (info) => {
          const v = info.getValue() || {};
          if (!v.city && !v.postalCode) return <span className={styles.dim}>—</span>;
          return (
            <span className={styles.dim}>
              {[v.city, v.state].filter(Boolean).join(', ')} {v.postalCode}
            </span>
          );
        },
      },
      {
        header: 'Placed',
        accessorKey: 'createdAt',
        cell: (info) =>
          info.getValue() ? new Date(info.getValue()).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric',
          }) : '—',
      },
      {
        header: '',
        accessorKey: 'view',
        cell: (info) => (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setDetailOrder(info.row.original)}
            data-testid={`merchant-order-view-${info.row.original._id}`}
          >
            Details
          </Button>
        ),
      },
    ],
    []
  );

  return (
    <div data-testid="merchant-orders-page">
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.title}>Orders for my products</h2>
          <p className={styles.subtitle}>
            Read-only view of orders that include products you own. Track shipment progress in real time.
          </p>
        </div>
      </div>

      <div className={styles.filtersToggleWrapper}>
        <button
          type="button"
          onClick={() => setShowFilters((p) => !p)}
          className={styles.filtersToggleButton}
          data-testid="merchant-orders-filters-toggle"
        >
          Filters
          {showFilters ? <ArrowUpIcon className={styles.iconSmall} /> : <ArrowDownIcon className={styles.iconSmall} />}
        </button>
      </div>

      <div className={`${styles.filtersContainer} ${showFilters ? styles.filtersShow : styles.filtersHide}`}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Search</label>
          <Input
            data-testid="merchant-orders-search"
            type="search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by Order ID (24 hex chars)"
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Shipment status</label>
          <div className={styles.dropdownWrap} data-testid="merchant-orders-shipment-filter">
            <FilterDropdown
              value={shipmentStatus || ''}
              options={SHIPMENT_FILTERS}
              onValueChange={(val) => { setShipmentStatus(val); setPage(1); }}
              ClassName={styles.dropdownGap}
            />
          </div>
        </div>
      </div>

      <DataTable columns={columns} data={rows} />

      <div className={styles.footerRow}>
        <div className={styles.footerLeft}>
          <div className={styles.rowsPerPageGroup}>
            <p className={styles.rowsPerPageLabel}>Rows per page</p>
            <div className={styles.dropdownWrap}>
              <FilterDropdown
                value={limit.toString()}
                options={[20, 50, 100].map((n) => ({ label: n.toString(), value: n.toString() }))}
                onValueChange={(val) => {
                  const num = parseInt(val, 10);
                  if (!isNaN(num)) { setLimit(num); setPage(1); }
                }}
                ClassName={styles.dropdownGap}
              />
            </div>
          </div>
          <div className={styles.paginationText}>
            {paginationText(page, limit, rows.length, totalCount)}
          </div>
        </div>
        <div className={styles.paginationContainer}>
          <TablePagination
            page={page}
            totalPages={totalPages}
            setPage={setPage}
            showPageNumber={false}
            variant="ghost"
          />
        </div>
      </div>

      {detailOrder && (
        <OrderDetailModal
          order={detailOrder}
          onClose={() => setDetailOrder(null)}
        />
      )}
    </div>
  );
}

/* ---------- read-only order detail modal ---------- */
function OrderDetailModal({ order, onClose }) {
  const [tracking, setTracking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!order?.shipmentId) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError('');
      const res = await TrackShipmentForMerchant(order.shipmentId);
      if (cancelled) return;
      if (res?.status === 'fail') setError(res.message || 'Tracking unavailable');
      else setTracking(res);
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [order?.shipmentId]);

  const scans = useMemo(() => {
    if (!tracking) return [];
    const list =
      tracking?.ShipmentData?.[0]?.Shipment?.Scans ||
      tracking?.Shipment?.Scans ||
      tracking?.ShipmentTrackActivities ||
      [];
    return Array.isArray(list) ? list : [];
  }, [tracking]);

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={`${styles.modalContent} ${styles.modalContentLarge}`}
        onClick={(e) => e.stopPropagation()}
        data-testid="merchant-order-detail-modal"
      >
        <div className={styles.modalHeader}>
          <h3>Order #{String(order._id).slice(-10)}</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.kvGrid}>
            <div className={styles.kv}>
              <span>Placed on</span>
              <strong>
                {order.createdAt ? new Date(order.createdAt).toLocaleString('en-IN') : '—'}
              </strong>
            </div>
            <div className={styles.kv}>
              <span>Payment</span>
              <strong><span className={`${styles.chip} ${paymentClass(order.paymentStatus)}`}>{order.paymentStatus || 'Pending'}</span></strong>
            </div>
            <div className={styles.kv}>
              <span>Shipment</span>
              <strong>
                {order.shipmentStatus ? (
                  <span className={`${styles.chip} ${shipmentClass(order.shipmentStatus)}`}>{order.shipmentStatus}</span>
                ) : (
                  <span className={styles.dim}>Not shipped yet</span>
                )}
              </strong>
            </div>
            {order.shipmentId && (
              <div className={styles.kv}>
                <span>AWB</span>
                <strong className={styles.mono}>{order.shipmentId}</strong>
              </div>
            )}
            <div className={styles.kv}>
              <span>My subtotal</span>
              <strong>₹{Number(order.myItemsTotal || 0).toFixed(2)}</strong>
            </div>
            <div className={styles.kv}>
              <span>Ship to</span>
              <strong>
                {order.shipTo ? [order.shipTo.city, order.shipTo.state, order.shipTo.postalCode].filter(Boolean).join(', ') : '—'}
              </strong>
            </div>
          </div>

          <h4 className={styles.sectionHeading}>Your items in this order</h4>
          <ul className={styles.itemList} data-testid="merchant-order-detail-items">
            {(order.myItems || []).map((it, i) => (
              <li key={i} className={styles.itemRow}>
                <div className={styles.itemMain}>
                  <strong>{it.title || 'Product'}</strong>
                  <span className={styles.dim}>
                    Qty {it.quantity}
                    {it.size ? ` • Size ${it.size}` : ''}
                    {it.color ? ` • ${it.color}` : ''}
                  </span>
                </div>
                <div className={styles.itemPrice}>
                  ₹{Number(it.totalPrice || it.discountedPrice || it.price || 0).toFixed(2)}
                </div>
              </li>
            ))}
          </ul>

          {order.shipmentId && (
            <>
              <h4 className={styles.sectionHeading}>Courier activity</h4>
              {loading ? (
                <p className={styles.dim}>Fetching latest scans…</p>
              ) : error ? (
                <p className={styles.dim}>{error}</p>
              ) : scans.length === 0 ? (
                <p className={styles.dim}>No scans yet.</p>
              ) : (
                <ul className={styles.scanList} data-testid="merchant-order-detail-scans">
                  {scans.map((s, i) => {
                    const status = s?.ScanDetail?.Scan || s?.Status || s?.status || s?.Scan;
                    const location = s?.ScanDetail?.ScannedLocation || s?.Location || s?.location;
                    const at = s?.ScanDetail?.ScanDateTime || s?.StatusDateTime || s?.date || s?.at;
                    return (
                      <li key={i} className={styles.scanItem}>
                        <div className={styles.scanTop}>
                          <strong>{status || '—'}</strong>
                          {at && <span className={styles.dim}>{new Date(at).toLocaleString('en-IN')}</span>}
                        </div>
                        {location && <div className={styles.dim}>{location}</div>}
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          )}
        </div>
        <div className={styles.modalFooter}>
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
