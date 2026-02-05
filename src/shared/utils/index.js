
import {clsx} from 'clsx';
import { twMerge } from 'tailwind-merge';

export async function getAllProductsParams({ page, limit, firstParam, slug, searchParams }) {
    let params = {};
    if (page) params.page = page;
    if (limit) params.limit = limit;
    if (firstParam) params.category = firstParam;
    if (slug?.[0]) params.subCategory = slug[0];
    if (slug?.[1]) params.type = slug[1];
    if (searchParams?.material) params.material = searchParams?.material;
    if (searchParams?.size) params.sizes = searchParams?.size;
    if (searchParams?.discount) params.discountPercentage = searchParams?.discount;
    if (searchParams?.rating) params.rating = searchParams?.rating;
    if (searchParams?.color) params.colors = searchParams?.color;
    if (searchParams?.q) params.searchString = searchParams?.q
    return params
}

export function objectToQueryString(params) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value == null || value === "") return;

    if (Array.isArray(value)) {
      // join array values with comma
      searchParams.set(key, value.join(","));
    } else {
      searchParams.set(key, String(value));
    }
  });

  return `?${searchParams.toString()}`;
}

export function cn(...inputs){
    return twMerge(clsx(inputs));
}

export const impSlug = (text) => {
  return text
    .toLowerCase()          // convert to lowercase
    .trim()                 // remove extra spaces at start & end
    .replace(/\s+/g, '-')   // replace spaces with -
};