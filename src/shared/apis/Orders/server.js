import { getAuthTokenFromRequest } from '@/app/api/routeServer';
import { cookies } from 'next/headers';
import { API_BASE_URL } from '@/shared/constants';
import axios from 'axios';

export async function GetMerchantOrdersData(params = {}) {
  try {
    const token = await getAuthTokenFromRequest(cookies);
    if (!token) throw new Error('No token found');

    const qp = new URLSearchParams({
      page: params.page || 1,
      limit: params.limit || 20,
      ...(params.orderStatus && { orderStatus: params.orderStatus }),
      ...(params.shipmentStatus && { shipmentStatus: params.shipmentStatus }),
      ...(params.orderId && { orderId: params.orderId }),
      ...(params.from && { from: params.from }),
      ...(params.to && { to: params.to }),
    });

    const response = await axios.get(
      `${API_BASE_URL}/product/merchant/orders?${qp.toString()}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response?.data || { orders: [], pageNo: 1, totalPages: 0, totalResults: 0 };
  } catch (error) {
    console.error('Error fetching merchant orders (server):', error?.message || error);
    return { orders: [], pageNo: 1, totalPages: 0, totalResults: 0 };
  }
}
