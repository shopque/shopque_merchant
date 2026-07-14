import Toaster from '@/shared/handlers/Custom/Toaster';
import axiosInstance from '@/shared/libs/axiosInstance';

export const GetMerchantOrders = async (params = {}) => {
  try {
    const response = await axiosInstance.get('/product/merchant/orders', { params });
    return response?.data || { status: 'fail', message: 'No data' };
  } catch (err) {
    const message = err.response?.data?.message || err.message || 'Failed to fetch orders';
    console.error('Error fetching merchant orders:', err);
    Toaster({ type: 'error', text: message });
    return { status: 'fail', message };
  }
};

export const TrackShipmentForMerchant = async (waybill) => {
  try {
    const response = await axiosInstance.get('/shipment/track', { params: { waybill } });
    return response?.data || {};
  } catch (err) {
    const message = err.response?.data?.message || err.message || 'Tracking unavailable';
    console.error('Track error:', err);
    return { status: 'fail', message };
  }
};
