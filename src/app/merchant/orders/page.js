import { GetMerchantOrdersData } from '@/shared/apis/Orders/server';
import OrdersPage from '@/shared/components/Comp/Orders';
import ServerWrapper from '@/shared/components/serverWrapper';

export default function Orders() {
  return (
    <ServerWrapper
      apiFunc={getMerchantOrders}
      Component={OrdersPage}
      propkeys="orders"
    />
  );
}

export async function getMerchantOrders() {
  const response = await GetMerchantOrdersData({ page: 1, limit: 20 });
  return response || { orders: [], pageNo: 1, totalPages: 0, totalResults: 0 };
}
