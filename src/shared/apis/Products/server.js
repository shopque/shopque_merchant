import { getAuthTokenFromRequest } from "@/app/api/routeServer";
import { cookies } from "next/headers"
import { API_BASE_URL } from '@/shared/constants';
import axios from 'axios';

export async function GetAllProductsData() {
  try {
    const token = await getAuthTokenFromRequest(cookies)
    if(!token) throw new Error("No token found");
    const response = await axios.get(`${API_BASE_URL}/product/merchant?page=1&limit=20`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response?.data || {};
  } catch (error) {
    console.error(error)
  }
}

export async function GetProductDetails({id}) {
  try {
    const token = await getAuthTokenFromRequest(cookies)
    if(!token) throw new Error("No token found");
    const response = await axios.get(`${API_BASE_URL}/product/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response?.data || {};
  } catch (error) {
    console.error(error)
  }
}