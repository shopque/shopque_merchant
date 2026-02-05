import axios from "axios";
import { API_BASE_URL } from "@/shared/constants";
import { getAuthTokenFromRequest } from "@/app/api/routeServer";
import { cookies } from "next/headers";

export async function GetAllSeo() {
  try {
    const token = await getAuthTokenFromRequest(cookies);
    const response = await axios.get(`${API_BASE_URL}/api/seo/all`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response?.data || {};
  } catch (error) {
    console.error("GetAllSeo server error:", error?.response?.data || error.message);
    return {};
  }
}

export async function GetSeoBySlug({ slug }) {
  try {
    const token = await getAuthTokenFromRequest(cookies);
    const response = await axios.get(`${API_BASE_URL}/api/seo`, {
      params: { slug },
      headers: { Authorization: `Bearer ${token}` },
    });
    return response?.data || {};
  } catch (error) {
    console.error("GetSeoBySlug server error:", error?.response?.data || error.message);
    return {};
  }
}

export async function CreateSeo({ slug, data }) {
  try {
    const token = await getAuthTokenFromRequest(cookies);
    const response = await axios.post(`${API_BASE_URL}/api/seo`, data, {
      params: { slug },
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response?.data || {};
  } catch (error) {
    console.error("CreateSeo server error:", error?.response?.data || error.message);
    return {};
  }
}

export async function UpdateSeo({ slug, data }) {
  try {
    const token = await getAuthTokenFromRequest(cookies);
    const response = await axios.patch(`${API_BASE_URL}/api/seo`, data, {
      params: { slug },
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response?.data || {};
  } catch (error) {
    console.error("UpdateSeo server error:", error?.response?.data || error.message);
    return {};
  }
}
