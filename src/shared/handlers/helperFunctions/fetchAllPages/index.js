import { API_BASE_URL } from "@/shared/constants";
import { getAllProductsParams, objectToQueryString } from "@/shared/utils";
import axios from "axios";
import Toaster from "../../Custom/Toaster";

export async function fetchAllPages({ filters }) {
  const allData = [];
  let page = 1;
  let totalPages = 1;
  let limit = 1000;
  while (page <= totalPages) {
    const response = await axios.get(`${API_BASE_URL}/product/merchant${filters?.search ? `?search=${filters?.search}` : ''}`);

    if (response.request.status == 200) {
      // transform data like in your hook
      const transformed = transformToTableRow({ data: response?.data?.data?.products, page, limit });

      allData.push(...transformed);
      totalPages = response?.data?.data?.totalPages;
      page++;
    }
    else {
      totalPages = 1
      page = 2
       Toaster({
        type: "error",
        text: "error while Downloading Data",
      });
      throw new Error("Invalid response from server");
    }

  }

  return allData;
}

export function transformToTableRow({ data, page, limit }) {
  return (data ?? []).map((product, index) => ({
    "S No": (page - 1) * limit + index + 1,
    'ID': product._id ?? "—",
    'Slug': product.slug ?? "—",
    'Title': product.title ?? "—",
    'Price': product.price != null ? `₹${product.price}` : "—",
    'Category': product.category ?? "—",
    "Sub Category": product.subCategory ?? "—",
    'Type': product.type ?? "—",
    'Rating': product.rating ?? "—",
    "Stock End Date": product.stockEndDate
      ? new Date(product.stockEndDate).toLocaleDateString()
      : "N/A",
    'Available': product.availabilityStatus ? "✅ Yes" : "❌ No",
    'Deleted': product.isDeleted === "true" ? "Yes" : "No",
    "Created At": product.createdAt
      ? new Date(product.createdAt).toLocaleDateString()
      : "—",
    "Updated At": product.updatedAt
      ? new Date(product.updatedAt).toLocaleDateString()
      : "—",
  }));
}