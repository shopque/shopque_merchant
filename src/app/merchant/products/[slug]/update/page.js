import { GetProductDetails } from "@/shared/apis/Products/server";
import CreateProduct from "@/shared/components/Comp/Products/create";
import ServerWrapper from "@/shared/components/serverWrapper";

export default async function UpdateProductPage({ params }) {
  const { slug } = await params;

  return (
    <ServerWrapper
      apiFunc={fetchProductDetails}
      dependentProps={{ id: slug }}
      Component={CreateProduct}
      componentProps={{ id: slug, isUpdating: true }}
      propkeys="data"
    />
  );
}

// Wrapper function for fetching product details
async function fetchProductDetails({ id }) {
    const response = await GetProductDetails({ id });
    return response?.data || [];
}
