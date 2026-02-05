import Toaster from "@/shared/handlers/Custom/Toaster";
import axiosInstance from "@/shared/libs/axiosInstance";

export async function GetAllSeo() {
  try {
    const response = await axiosInstance.get(`/api/seo/all`);
    return response?.data || {};
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to fetch SEO list";
    Toaster({ type: "error", text: message });
    console.error("GetAllSeo error:", error);
    return {};
  }
}

export async function GetSeoBySlug({ slug }) {
  try {
    const response = await axiosInstance.get(`/api/seo`, { params: { slug } });
    return response?.data || {};
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to fetch SEO";
    Toaster({ type: "error", text: message });
    console.error("GetSeoBySlug error:", error);
    return {};
  }
}

export async function CreateSeo({ slug, data }) {
  try {
    const response = await axiosInstance.post(`/api/seo`, data, { params: { slug } });
    const responsedata = response?.data;
    if (responsedata?.status === "success") {
      Toaster({ type: "success", text: "SEO created successfully" });
      return { success: true, data: responsedata };
    }
    Toaster({ type: "error", text: responsedata?.message || "Failed to create SEO" });
    return { success: false, message: responsedata?.message };
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to create SEO";
    Toaster({ type: "error", text: message });
    console.error("CreateSeo error:", error);
    return { success: false, message };
  }
}

export async function UpdateSeo({ slug, data }) {
  try {
    const response = await axiosInstance.patch(`/api/seo`, data, { params: { slug } });
    const responsedata = response?.data;
    if (responsedata?.status === "success") {
      Toaster({ type: "success", text: "SEO updated successfully" });
      return { success: true, data: responsedata };
    }
    Toaster({ type: "error", text: responsedata?.message || "Failed to update SEO" });
    return { success: false, message: responsedata?.message };
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to update SEO";
    Toaster({ type: "error", text: message });
    console.error("UpdateSeo error:", error);
    return { success: false, message };
  }
}

export async function DeleteSeo({ slug }) {
  try {
    const response = await axiosInstance.delete(`/api/seo`, { params: { slug } });
    const responsedata = response?.data;
    if (responsedata?.status === "success") {
      Toaster({ type: "success", text: "SEO deleted successfully" });
      return { success: true, data: responsedata };
    }
    Toaster({ type: "error", text: responsedata?.message || "Failed to delete SEO" });
    return { success: false, message: responsedata?.message };
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Failed to delete SEO";
    Toaster({ type: "error", text: message });
    console.error("DeleteSeo error:", error);
    return { success: false, message };
  }
}
