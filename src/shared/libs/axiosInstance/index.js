// src/shared/libs/axiosInstance.js
import axios from 'axios';
import { getCookie } from '@/shared/handlers/helperFunctions';
import { API_BASE_URL } from '@/shared/constants';
import Toaster from '@/shared/handlers/Custom/Toaster';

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
    const apiMessage = error.response?.data?.message || error.message;
    const isActiveRequestError =
      apiMessage === 'An active request already exists for this resource';

    if (isActiveRequestError) {
      Toaster({
        type: 'error',
        text: apiMessage,
      });
    } else if (status === 401) {
      console.warn("Unauthorized. Possibly redirect to login.");
    } else if (status === 500) {
      console.error("Internal Server Error.");
    } else {
      console.error("API error:", apiMessage);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
