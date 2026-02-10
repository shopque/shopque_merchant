/**
 * Request Management Constants & Utilities
 */

export const REQUEST_TYPES = {
  INVENTORY_UPDATE: "inventory_update",
  PROFILE_UPDATE: "profile_update",
  PAYOUT_REQUEST: "payout_request",
  REFUND_REQUEST: "refund_request",
  DISPUTE: "dispute",
  BULK_UPLOAD: "bulk_upload",
  CATEGORY_CHANGE: "category_change",
  PROMOTION_REQUEST: "promotion_request",
};

export const REQUEST_STATUSES = {
  PENDING: "pending",
  UNDER_REVIEW: "under_review",
  PARTIALLY_APPROVED: "partially_approved",
  APPROVED: "approved",
  REJECTED: "rejected",
  WITHDRAWN: "withdrawn",
  EXPIRED: "expired",
};

export const REQUEST_PRIORITIES = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  URGENT: "urgent",
};

/**
 * Status color mapping for UI badges
 */
export const STATUS_BADGE_CONFIG = {
  pending: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    icon: "⏳",
    label: "Pending",
  },
  under_review: {
    bg: "bg-blue-100",
    text: "text-blue-800",
    icon: "🔍",
    label: "Under Review",
  },
  partially_approved: {
    bg: "bg-purple-100",
    text: "text-purple-800",
    icon: "⚡",
    label: "Partially Approved",
  },
  approved: {
    bg: "bg-green-100",
    text: "text-green-800",
    icon: "✅",
    label: "Approved",
  },
  rejected: {
    bg: "bg-red-100",
    text: "text-red-800",
    icon: "❌",
    label: "Rejected",
  },
  withdrawn: {
    bg: "bg-gray-100",
    text: "text-gray-800",
    icon: "📦",
    label: "Withdrawn",
  },
  expired: {
    bg: "bg-gray-200",
    text: "text-gray-600",
    icon: "⏰",
    label: "Expired",
  },
};

/**
 * Priority badge colors
 */
export const PRIORITY_BADGE_CONFIG = {
  low: {
    bg: "bg-green-100",
    text: "text-green-800",
    label: "Low",
  },
  medium: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    label: "Medium",
  },
  high: {
    bg: "bg-orange-100",
    text: "text-orange-800",
    label: "High",
  },
  urgent: {
    bg: "bg-red-100",
    text: "text-red-800",
    label: "Urgent",
  },
};

/**
 * Request type information
 */
export const REQUEST_TYPE_INFO = {
  inventory_update: {
    title: "Inventory Update",
    description: "Update product details like price, description, category",
    icon: "📦",
    color: "blue",
  },
  profile_update: {
    title: "Profile Update",
    description: "Update your merchant profile information",
    icon: "👤",
    color: "purple",
  },
  payout_request: {
    title: "Payout Request",
    description: "Request payment for your sales",
    icon: "💳",
    color: "green",
  },
  refund_request: {
    title: "Refund Request",
    description: "Request refund for a customer order",
    icon: "↩️",
    color: "orange",
  },
  dispute: {
    title: "Raise Dispute",
    description: "Dispute a transaction or charge",
    icon: "⚠️",
    color: "red",
  },
  bulk_upload: {
    title: "Bulk Upload",
    description: "Upload multiple products/data at once",
    icon: "📤",
    color: "indigo",
  },
  category_change: {
    title: "Category Change",
    description: "Move products to different category",
    icon: "📁",
    color: "teal",
  },
  promotion_request: {
    title: "Promotion Request",
    description: "Request promotional features or campaigns",
    icon: "🚀",
    color: "pink",
  },
};

/**
 * Get status badge configuration
 * @param {string} status - Request status
 * @returns {Object} - Badge configuration
 */
export const getStatusBadge = (status) => {
  return STATUS_BADGE_CONFIG[status] || STATUS_BADGE_CONFIG.pending;
};

/**
 * Get priority badge configuration
 * @param {string} priority - Request priority
 * @returns {Object} - Badge configuration
 */
export const getPriorityBadge = (priority) => {
  return PRIORITY_BADGE_CONFIG[priority] || PRIORITY_BADGE_CONFIG.medium;
};

/**
 * Get request type info
 * @param {string} type - Request type
 * @returns {Object} - Type information
 */
export const getRequestTypeInfo = (type) => {
  return REQUEST_TYPE_INFO[type] || REQUEST_TYPE_INFO.inventory_update;
};

/**
 * Check if request can be withdrawn
 * @param {string} status - Current status
 * @returns {boolean} - Whether request can be withdrawn
 */
export const canWithdrawRequest = (status) => {
  return [
    REQUEST_STATUSES.PENDING,
    REQUEST_STATUSES.UNDER_REVIEW,
  ].includes(status);
};

/**
 * Check if request needs requester response
 * @param {string} status - Current status
 * @returns {boolean} - Whether requester action needed
 */
export const needsRequesterResponse = (status) => {
  return status === REQUEST_STATUSES.PARTIALLY_APPROVED;
};

/**
 * Get action buttons based on status
 * @param {string} status - Request status
 * @returns {Array} - Array of available actions
 */
export const getAvailableActions = (status) => {
  const actions = [];

  if (canWithdrawRequest(status)) {
    actions.push({
      type: "withdraw",
      label: "Cancel Request",
      variant: "destructive",
    });
  }

  if (needsRequesterResponse(status)) {
    actions.push(
      { type: "accept", label: "Accept Changes", variant: "success" },
      { type: "reject", label: "Reject & Resubmit", variant: "secondary" }
    );
  }

  return actions;
};

/**
 * Format approval response for display
 * @param {Object} adminResponse - Admin's field-level decisions
 * @returns {Object} - Formatted response with approved and rejected fields
 */
export const formatApprovalResponse = (adminResponse) => {
  if (!adminResponse) return { approved: [], rejected: [] };

  const approved = [];
  const rejected = [];

  Object.entries(adminResponse).forEach(([field, decision]) => {
    if (decision.approved) {
      approved.push(field);
    } else {
      rejected.push({
        field,
        reason: decision.reason || "Not specified",
      });
    }
  });

  return { approved, rejected };
};

/**
 * Calculate request status based on admin response
 * @param {Object} adminResponse - Field-level decisions
 * @returns {string} - Calculated status
 */
export const calculateStatusFromResponse = (adminResponse) => {
  if (!adminResponse || Object.keys(adminResponse).length === 0) {
    return REQUEST_STATUSES.UNDER_REVIEW;
  }

  const responses = Object.values(adminResponse);
  const allApproved = responses.every((r) => r.approved === true);
  const allRejected = responses.every((r) => r.approved === false);

  if (allApproved) return REQUEST_STATUSES.APPROVED;
  if (allRejected) return REQUEST_STATUSES.REJECTED;
  return REQUEST_STATUSES.PARTIALLY_APPROVED;
};
