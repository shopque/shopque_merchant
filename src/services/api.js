// src/shared/libs/apiUtils.js

import axiosInstance from "@/shared/libs/axiosInstance";

export const getAxios = async (endpoint, params = {}) => {
  try {
    const response = await axiosInstance.get(endpoint, { params });
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const postAxios = async (endpoint, body = {}) => {
  try {
    const response = await axiosInstance.post(endpoint, body);
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const putAxios = async (endpoint, body = {}) => {
  try {
    const response = await axiosInstance.put(endpoint, body);
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const deleteAxios = async (endpoint, body = {}) => {
  try {
    const response = await axiosInstance.delete(endpoint, {
      data: body,
    });
    return response.data;
  } catch (err) {
    throw err;
  }
};
