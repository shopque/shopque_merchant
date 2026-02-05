// src/shared/constants/content/productColumns.js
"use client";
import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper();

export const productColumns = (page, limit) => [
  {
    header: "S. No.",
    cell: (info) => (page - 1) * limit + info.row.index + 1,
  },
  columnHelper.accessor("_id", {
    header: "ID",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("slug", {
    header: "Slug",
    cell: (info) => info.getValue(),
    className: "min-w-[200px]",
  }),
  columnHelper.accessor("title", {
    header: "Title",
    cell: (info) => info.getValue(),
    className: "min-w-[120px]"
  }),
  columnHelper.accessor("price", {
    header: "Price",
    cell: (info) => `₹${info.getValue()}`,
  }),
  columnHelper.accessor("discountPercentage", {
    header: "Discount (%)",
    cell: (info) => `${info.getValue() || 0}%`,
  }),
  columnHelper.accessor("discountedPrice", {
    header: "Discounted Price",
    cell: (info) => {
      const row = info.row.original;
      const price = row.price;
      const discountPercentage = row.discountPercentage || 0;
      const calculated = price - (price * discountPercentage) / 100;
      return `₹${calculated.toFixed(2)}`;
    },
    id: "discountedPrice",
  }),
  columnHelper.accessor("category", {
    header: "Category",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("subCategory", {
    header: "Sub Category",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("type", {
    header: "Type",
    cell: (info) => info.getValue(),
    className: "min-w-[100px]"
  }),
  columnHelper.accessor("rating", {
    header: "Rating",
    cell: (info) => info.getValue() ?? "-",
  }),
  columnHelper.accessor("stockEndDate", {
    header: "Stock End Date",
    cell: (info) =>
      info.getValue()
        ? new Date(info.getValue()).toLocaleDateString()
        : "N/A",
  }),
  columnHelper.accessor("availabilityStatus", {
    header: "Available",
    cell: (info) => (info.getValue() ? "✅ Yes" : "❌ No"),
  }),
  columnHelper.accessor("isDeleted", {
    header: "Deleted",
    cell: (info) => (info.getValue() === "true" ? "Yes" : "No"),
  }),
  columnHelper.accessor("createdAt", {
    header: "Created At",
    cell: (info) => new Date(info.getValue()).toLocaleDateString(),
  }),
  columnHelper.accessor("updatedAt", {
    header: "Updated At",
    cell: (info) => new Date(info.getValue()).toLocaleDateString(),
  }),
  columnHelper.accessor("Update", {
    header: "Update",
    cell: (info) => info.getValue(), // you can render a button here
  }),
  columnHelper.accessor("Delete", {
    header: "Delete",
    cell: (info) => info.getValue(), // you can render a button here
  }),
];
