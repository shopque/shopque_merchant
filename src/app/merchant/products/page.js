import { GetAllProductsData } from "@/shared/apis/Products/server";
import ProductsPage from "@/shared/components/Comp/Products";
import ServerWrapper from "@/shared/components/serverWrapper";

export default function Products() {
  return (
        <ServerWrapper
      apiFunc={getAllProducts}
      Component={ProductsPage}
      propkeys="products"
    />
  );
}

export async function getAllProducts() {
  const response = await GetAllProductsData();
  return response?.data || {}
}
