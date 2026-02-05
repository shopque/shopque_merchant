// src/shared/libs/axiosInstance.js
import axios from 'axios';
import { getCookie } from '@/shared/handlers/helperFunctions';
import { API_BASE_URL } from '@/shared/constants';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL, // use .env for flexibility
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getCookie('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      console.warn("Unauthorized. Possibly redirect to login.");
    } else if (status === 500) {
      console.error("Internal Server Error.");
    } else {
      console.error("API error:", error.response?.data?.message || error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
