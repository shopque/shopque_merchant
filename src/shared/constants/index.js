export const SITE_NAME = "ShopQue";
export const API_BASE_URL = process.env.REACT_APP_API_INTERNAL_BASE_URL ? `${process.env.REACT_APP_API_INTERNAL_BASE_URL}` : "http://127.0.0.1:8000";
export const DOMAIN = "https://shopque.com";
export const NEXT_PUBLIC_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const API_ROUTE = (route) => `${NEXT_PUBLIC_BASE_PATH}${route}`;

