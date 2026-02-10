import { API_BASE_URL } from "@/shared/constants";
import axiosInstance from "@/shared/libs/axiosInstance";


// ==================== CREATE REQUEST ====================

/**
 * Create a new inventory update request
 * @param {Object} data - Request data containing product details to update
 * @returns {Promise<Object>} - Response with request ID and status
 */
export const CreateInventoryUpdateRequest = async (data) => {
  try {
    const response = await axiosInstance.post(
      `/requests`,
      {
        request_type: "inventory_update",
        reference_id: data.product_id,
        reference_type: "product",
        request_data: {
          title: data.title,
          price: data.price,
          description: data.description,
          category: data.category,
          subCategory: data.subCategory,
          type: data.type,
          discountPercentage: data.discountPercentage,
          colors: data.colors,
          sizeStock: data.sizeStock,
          availabilityStatus: data.availabilityStatus,
        },
        priority: data.priority || "medium",
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response?.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error creating inventory update request:", error);
    return null;
  }
};

// ==================== GET REQUESTS ====================

/**
 * Get all requests for merchant with pagination and filters
 * @param {Object} params - Query parameters (page, limit, status, request_type)
 * @returns {Promise<Object>} - List of requests and pagination info
 */
export const GetAllRequests = async (params = {}) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const response = await axiosInstance.get(
      `/requests${queryString ? `?${queryString}` : ""}`,
      {
        headers: {
          "Content-Type": "application/json",
          
        },
      }
    );

    if (response?.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error fetching requests:", error);
    return null;
  }
};

/**
 * Get request statistics (counts by status, type, etc.)
 * @returns {Promise<Object>} - Statistics object
 */
export const GetRequestStats = async () => {
  try {
    const response = await axiosInstance.get('/requests/dashboard', {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response?.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error fetching request stats:", error);
    return null;
  }
};

// ==================== GET SINGLE REQUEST ====================

/**
 * Get detailed information about a specific request
 * @param {string} requestId - The request ID
 * @returns {Promise<Object>} - Request details with admin response and history
 */
export const GetRequestById = async (requestId) => {
  try {
    const response = await axiosInstance.get(`/requests/${requestId}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response?.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error fetching request details:", error);
    return null;
  }
};

// ==================== RESPOND TO REQUEST ====================

/**
 * Respond to a partially approved request (accept or reject)
 * @param {string} requestId - The request ID
 * @param {string} response - "accepted" or "rejected"
 * @returns {Promise<Object>} - Updated request status
 */
export const RespondToPartialApproval = async (requestId, response) => {
  try {
    const result = await axiosInstance.patch(
      `/requests/${requestId}/respond`,
      {
        requester_response: response,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (result?.status === 200) {
      return result.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error responding to request:", error);
    return null;
  }
};

// ==================== WITHDRAW REQUEST ====================

/**
 * Withdraw a pending request
 * @param {string} requestId - The request ID
 * @returns {Promise<Object>} - Success response
 */
export const WithdrawRequest = async (requestId) => {
  try {
    const response = await axiosInstance.delete(
      `/requests/${requestId}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response?.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error withdrawing request:", error);
    return null;
  }
};

// ==================== EXPORT REQUESTS ====================

/**
 * Export requests to Excel
 * @param {Array} data - Array of request objects
 * @returns {void} - Downloads Excel file
 */
export const ExportRequestsToExcel = (data, filename = "requests.xlsx") => {
  const { exportEnquiriesToExcel } = require("@/shared/handlers/helperFunctions/exportExcelFile");
  exportEnquiriesToExcel(data, filename);
};
