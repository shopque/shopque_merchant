import Toaster from "@/shared/handlers/Custom/Toaster";
import axiosInstance from "@/shared/libs/axiosInstance";

export async function GetAllProductsData({search, page = 1, limit = 20}) {
  try {
    const response = await axiosInstance.get(`/product/merchant?${`page=${page}`} ${`&limit=${limit}`} ${search ? `&search=${search}` : ''}`);
    return response?.data || {};
  } catch (error) {
    console.log(error)
  }
}

export async function GetProductById(id) {
  try {
    const response = await axiosInstance.get(`/product/${id}`);
    return response?.data || null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export const DeleteProductById = async (id) => {
    try {
      const response = await axiosInstance.delete(`/product/${id}`);
      const data = response.data;
      if (data.status === "success") {
          Toaster({
          type: "success",
          text: "Account deleted successfully",
        });
        return true;
      } else {
        Toaster({
          type: "error",
          text: data.message || "Failed to delete account",
        });
        return false;
      }
    } catch (error) {
      console.error("Failed to delete account", error);
      Toaster({
        type: "error",
        text: "Error while deleting account",
      });
      return false
    }
  };

  export const CreateProductDetails = async ({data}) => {
    try {
      const response = await axiosInstance.post(`/product`, data);
      const responsedata = response.data;

      if (responsedata.status === 'success') {
        Toaster({ type: 'success', text: 'Product created successfully' });
        return { success: true, data: responsedata };
      } else {
        Toaster({ type: 'error', text: responsedata.message || 'Failed to create product' });
        return { success: false, message: responsedata.message };
      }
    } catch (err) {
      let errorMessage = 'Failed to create product';
      
      // Handle different HTTP status codes
      if (err.response?.status === 409) {
        errorMessage = err.response?.data?.message || 'Product already exists (Conflict)';
      } else if (err.response?.status === 400) {
        errorMessage = err.response?.data?.message || 'Invalid product data';
      } else if (err.response?.status === 401) {
        errorMessage = 'Unauthorized - Please login again';
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      Toaster({ type: 'error', text: errorMessage });
      console.error('CreateProductDetails Error:', err);
      return { success: false, message: errorMessage };
    }
  };

  export const UpdateProductDetails = async ({id, data}) => {
    try {
      const response = await axiosInstance.put(`/product/${id}`, data);
      const responsedata = response.data;

      if (responsedata.status === 'success') {
        Toaster({ type: 'success', text: 'Product updated successfully' });
        return { success: true, data: responsedata };
      } else {
        Toaster({ type: 'error', text: responsedata.message || 'Failed to update product' });
        return { success: false, message: responsedata.message };
      }
    } catch (err) {
      let errorMessage = 'Failed to update product';
      
      // Handle different HTTP status codes
      if (err.response?.status === 404) {
        errorMessage = err.response?.data?.message || 'Product not found';
      } else if (err.response?.status === 403) {
        errorMessage = err.response?.data?.message || 'You do not have permission to update this product';
      } else if (err.response?.status === 400) {
        errorMessage = err.response?.data?.message || 'Invalid product data';
      } else if (err.response?.status === 401) {
        errorMessage = 'Unauthorized - Please login again';
      } else {
        errorMessage = "Something went wrong!";
      }
      
      Toaster({ type: 'error', text: errorMessage });
      console.error('UpdateProductDetails Error:', err);
      return { success: false, message: errorMessage };
    }
  };