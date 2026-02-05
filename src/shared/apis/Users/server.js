import { getAuthTokenFromRequest } from "@/app/api/routeServer";
import { cookies } from "next/headers"
import { API_BASE_URL } from '@/shared/constants';
import axios from 'axios';

export async function GetAllUsers() {
  try {
    const token = await getAuthTokenFromRequest(cookies)
    if(!token) throw new Error("No token found");
    const response = await axios.get(`${API_BASE_URL}/user/alluserdata`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response?.data || {};
  } catch (error) {
    console.log(error)
  }
}

export async function GetUserDetails({id}) {
  try {
    const token = await getAuthTokenFromRequest(cookies)
    if(!token) throw new Error("No token found");
    const response = await axios.get(`${API_BASE_URL}/user/Details/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response?.data || {};
  } catch (error) {
    console.log(error)
  }
}
export async function GetUserData({id}) {
  try {
    const token = await getAuthTokenFromRequest(cookies)
    if(!token) throw new Error("No token found");
    const response = await axios.get(`${API_BASE_URL}/user/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response?.data || {};
  } catch (error) {
    console.log(error)
  }
}