'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../../../Reusable/button';
import { GetRequestById, RespondToPartialApproval, WithdrawRequest } from '@/shared/apis/Requests/client';
import Toaster from '@/shared/handlers/Custom/Toaster';
import Popover from '../../../Reusable/AcceptPopOver';
import styles from './style.module.scss';
import {
  getStatusBadge,
  getPriorityBadge,
  getRequestTypeInfo,
  REQUEST_STATUSES,
  canWithdrawRequest,
  formatApprovalResponse,
  getAvailableActions,
} from '@/shared/constants/requestConstants';

export default function RequestDetailsPage({ requestId }) {
  const router = useRouter();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [responding, setResponding] = useState(false);
  const [showPopover, setShowPopover] = useState(false);
  const [popoverAction, setPopoverAction] = useState(null);

  useEffect(() => {
    fetchRequest();
  }, [requestId]);

  const fetchRequest = async () => {
    setLoading(true);
    const result = await GetRequestById(requestId);
    if (result?.status === 'success') {
      setRequest(result.data.request);
    } else {
      Toaster({
        type: 'error',
        text: 'Failed to load request details',
      });
    }
    setLoading(false);
  };

  const handleAction = (action) => {
    setPopoverAction(action);
    setShowPopover(true);
  };

  const handleConfirm = async (confirmed) => {
    setShowPopover(false);
    if (!confirmed) return;

    setResponding(true);

    if (popoverAction === 'accept') {
      const result = await RespondToPartialApproval(requestId, 'accepted');
      if (result?.status === 'success') {
        Toaster({
          type: 'success',
          text: 'Changes accepted successfully',
        });
        await fetchRequest();
      } else {
        Toaster({
          type: 'error',
          text: 'Failed to accept changes',
        });
      }
    } else if (popoverAction === 'reject') {
      const result = await RespondToPartialApproval(requestId, 'rejected');
      if (result?.status === 'success') {
        Toaster({
          type: 'success',
          text: 'Request rejected. You can create a new request.',
        });
        setTimeout(() => router.push('/merchant/requests'), 1500);
      } else {
        Toaster({
          type: 'error',
          text: 'Failed to reject request',
        });
      }
    } else if (popoverAction === 'withdraw') {
      const result = await WithdrawRequest(requestId);
      if (result?.status === 'success') {
        Toaster({
          type: 'success',
          text: 'Request canceled successfully',
        });
        setTimeout(() => router.push('/merchant/requests'), 1500);
      } else {
        Toaster({
          type: 'error',
          text: 'Failed to cancel request',
        });
      }
    }

    setResponding(false);
  };

  if (loading) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.loadingIcon}>⏳</div>
        <p className={styles.loadingText}>Loading request details...</p>
      </div>
    );
  }

  if (!request) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>❌</div>
        <p className={styles.emptyText}>Request not found</p>
        <Button onClick={() => router.push('/merchant/requests')} size="md">
          Back to Requests
        </Button>
      </div>
    );
  }

  const statusBadge = getStatusBadge(request.status);
  const priorityBadge = getPriorityBadge(request.priority);
  const typeInfo = getRequestTypeInfo(request.request_type);
  const approvalInfo = formatApprovalResponse(request.admin_response);
  const availableActions = getAvailableActions(request.status);

  return (
    <div className={styles.detailsPage}>
      {/* Header */}
      <div className={styles.headerCard}>
        <div className={styles.headerRow}>
          <div className={styles.headerInfo}>
            <h1 className={styles.title}>Request Details</h1>
            <div className={styles.idRow}>
              <span>ID: {request._id}</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(request._id);
                  Toaster({
                    type: 'success',
                    text: 'Request ID copied',
                  });
                }}
                className={styles.copyButton}
              >
                📋 Copy
              </button>
            </div>
          </div>

          <div className={styles.badgeColumn}>
            <div
              className={`${styles.statusBadge} ${styles[`status-${request.status}`]}`}
            >
              <span className={styles.statusBadgeIcon}>{statusBadge.icon}</span>
              {statusBadge.label}
            </div>
            <div className={`${styles.priorityBadge} ${styles[`priority-${request.priority}`]}`}>
              {priorityBadge.label} Priority
            </div>
          </div>
        </div>

        <div className={styles.metaGrid}>
          <div className={styles.metaItem}>
            <p className={styles.metaLabel}>Type</p>
            <p className={styles.metaValue}>
              <span className={styles.metaIcon}>{typeInfo.icon}</span>
              {typeInfo.title}
            </p>
          </div>
          <div className={styles.metaItem}>
            <p className={styles.metaLabel}>Submitted</p>
            <p className={styles.metaValue}>{new Date(request.created_at).toLocaleDateString()}</p>
          </div>
          <div className={styles.metaItem}>
            <p className={styles.metaLabel}>Last Updated</p>
            <p className={styles.metaValue}>{new Date(request.updated_at).toLocaleDateString()}</p>
          </div>
          {request.reviewed_at && (
            <div className={styles.metaItem}>
              <p className={styles.metaLabel}>Reviewed</p>
              <p className={styles.metaValue}>{new Date(request.reviewed_at).toLocaleDateString()}</p>
            </div>
          )}
        </div>
      </div>

      {/* Request Data Section */}
      <div className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>Requested Changes</h2>
        <div className={styles.requestGrid}>
          {request.request_data &&
            Object.entries(request.request_data).map(([key, value]) => (
              <div key={key} className={styles.requestCard}>
                <p className={styles.requestLabel}>{key.replace(/_/g, ' ')}</p>
                <p className={styles.requestValue}>
                  {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                </p>
              </div>
            ))}
        </div>
      </div>

      {/* Admin Response Section */}
      {request.admin_response && (
        <div className={styles.sectionCard}>
          <h2 className={styles.sectionTitle}>Admin Review</h2>

          {/* Approved Fields */}
          {approvalInfo.approved.length > 0 && (
            <div className={styles.approvalBlock}>
              <h3 className={styles.approvedTitle}>✅ Approved Fields</h3>
              <div className={styles.approvedCard}>
                {approvalInfo.approved.map((field) => (
                  <div key={field} className={styles.approvedItem}>
                    • {field.replace(/_/g, ' ')}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rejected Fields */}
          {approvalInfo.rejected.length > 0 && (
            <div className={styles.approvalBlock}>
              <h3 className={styles.rejectedTitle}>❌ Rejected Fields</h3>
              <div className={styles.rejectedList}>
                {approvalInfo.rejected.map(({ field, reason }) => (
                  <div
                    key={field}
                    className={styles.rejectedCard}
                  >
                    <p className={styles.rejectedField}>
                      {field.replace(/_/g, ' ')}
                    </p>
                    <p className={styles.rejectedReason}>Reason: {reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admin Notes */}
          {request.admin_notes && (
            <div className={styles.adminNotesCard}>
              <p className={styles.adminNotesTitle}>Admin Notes:</p>
              <p className={styles.adminNotesText}>{request.admin_notes}</p>
            </div>
          )}
        </div>
      )}

      {/* Requester Notes */}
      {request.requester_notes && (
        <div className={styles.sectionCard}>
          <h2 className={styles.sectionTitle}>Your Notes</h2>
          <div className={styles.notesCard}>
            <p className={styles.notesText}>{request.requester_notes}</p>
          </div>
        </div>
      )}

      {/* Status Timeline */}
      <div className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>Timeline</h2>
        <div className={styles.timelineList}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineMarker}>
              <div className={`${styles.timelineDot} ${styles.timelineDotPrimary}`}></div>
              <div className={styles.timelineLine}></div>
            </div>
            <div className={styles.timelineContent}>
              <p className={styles.timelineTitle}>Request Created</p>
              <p className={styles.timelineDate}>{new Date(request.created_at).toLocaleString()}</p>
            </div>
          </div>

          {request.reviewed_at && (
            <div className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <div
                  className={`${styles.timelineDot} ${
                    request.status === REQUEST_STATUSES.APPROVED
                      ? styles.timelineDotSuccess
                      : styles.timelineDotError
                  }`}
                ></div>
              </div>
              <div className={styles.timelineContent}>
                <p className={styles.timelineTitle}>Request Reviewed</p>
                <p className={styles.timelineDate}>{new Date(request.reviewed_at).toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className={styles.actionCard}>
        {request.status === REQUEST_STATUSES.PARTIALLY_APPROVED && (
          <>
            <Button
              onClick={() => handleAction('accept')}
              disabled={responding}
              className={styles.acceptButton}
              size="md"
            >
              {responding ? 'Processing...' : 'Accept Changes'}
            </Button>
            <Button
              onClick={() => handleAction('reject')}
              disabled={responding}
              className={styles.rejectButton}
              size="md"
            >
              {responding ? 'Processing...' : 'Reject & Resubmit'}
            </Button>
          </>
        )}

        {canWithdrawRequest(request.status) && (
          <Button
            onClick={() => handleAction('withdraw')}
            disabled={responding}
            variant="destructive"
            size="md"
          >
            {responding ? 'Processing...' : 'Cancel Request'}
          </Button>
        )}

        <Button
          onClick={() => router.push('/merchant/requests')}
          className={styles.backButton}
          size="md"
        >
          Back to Requests
        </Button>
      </div>


      {/* Confirmation Popover */}
      <Popover
        isOpen={showPopover}
        onClose={() => setShowPopover(false)}
        screens={[
          {
            text:
              popoverAction === 'accept'
                ? 'Accept the approved changes to your request?'
                : popoverAction === 'reject'
                ? 'Reject this request? You can create a new one with modified details.'
                : 'Cancel this request? This action cannot be undone.',
            buttons: {
              yes:
                popoverAction === 'accept'
                  ? 'Yes, Accept'
                  : popoverAction === 'reject'
                  ? 'Yes, Reject'
                  : 'Yes, Cancel',
              no: 'Back',
            },
          },
        ]}
        onSubmit={handleConfirm}
      />
    </div>
  );
}
