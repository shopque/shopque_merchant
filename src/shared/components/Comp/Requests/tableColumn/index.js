"use client";
import { createColumnHelper } from "@tanstack/react-table";
import {
  getStatusBadge,
  getPriorityBadge,
  getRequestTypeInfo,
} from "@/shared/constants/requestConstants";

const columnHelper = createColumnHelper();

export const requestColumns = () => [
  {
    header: "S. No.",
    cell: (info) => info.row.index + 1,
  },
  columnHelper.accessor((row) => row._id || row.id, {
    id: "request_id",
    header: "Request ID",
    cell: (info) => (
      <span className="font-mono text-sm text-blue-600 hover:underline cursor-pointer">
        {info.getValue()?.substring(0, 20)}...
      </span>
    ),
    className: "min-w-[200px]",
  }),
  columnHelper.accessor("request_type", {
    header: "Type",
    cell: (info) => {
      const typeInfo = getRequestTypeInfo(info.getValue());
      return (
        <div className="flex items-center gap-2">
          <span className="text-lg">{typeInfo.icon}</span>
          <span className="text-sm font-medium">{typeInfo.title}</span>
        </div>
      );
    },
    className: "min-w-[160px]",
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => {
      const badgeConfig = getStatusBadge(info.getValue());
      return (
        <div
          className={`${badgeConfig.bg} ${badgeConfig.text} !px-3 !py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1`}
        >
          <span>{badgeConfig.icon}</span>
          {badgeConfig.label}
        </div>
      );
    },
    className: "min-w-[140px]",
  }),
  columnHelper.accessor("priority", {
    header: "Priority",
    cell: (info) => {
      const priorityConfig = getPriorityBadge(info.getValue());
      return (
        <div className={`${priorityConfig.bg} ${priorityConfig.text} !px-2 !py-1 rounded text-xs font-semibold`}>
          {priorityConfig.label}
        </div>
      );
    },
    className: "min-w-[100px]",
  }),
  columnHelper.accessor("created_at", {
    header: "Submitted",
    cell: (info) =>
      info.getValue()
        ? new Date(info.getValue()).toLocaleDateString()
        : "N/A",
    className: "min-w-[110px]",
  }),
  columnHelper.accessor("updated_at", {
    header: "Last Updated",
    cell: (info) =>
      info.getValue()
        ? new Date(info.getValue()).toLocaleDateString()
        : "N/A",
    className: "min-w-[110px]",
  }),
  columnHelper.accessor("reviewed_at", {
    header: "Reviewed",
    cell: (info) =>
      info.getValue()
        ? new Date(info.getValue()).toLocaleDateString()
        : "Pending",
    className: "min-w-[110px]",
  }),
  {
    header: "Actions",
    id: "actions",
    cell: (info) => info.getValue(),
    className: "min-w-[100px]",
  },
];
