"use client";
import { useReactTable, flexRender, getCoreRowModel } from "@tanstack/react-table";

export function DataTable({ columns, data }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-scroll rounded-lg shadow-md">
    <table className="w-full">
      <thead className="bg-gray-100">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header, ind) => (
              <th key={header.id} className={`whitespace-nowrap !p-1 !py-3 !pl-2 text-left ${ind ===0 && '!pl-7'} ${header.column.columnDef.className ? header.column.columnDef.className : ''}`}>
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row,index) => (
          <tr key={row.id} className={`${index !== 0 && 'border-t'}`}>
            {row.getVisibleCells().map((cell, ind) => (
              <td key={cell.id} className={`!p-1 !pl-2 ${ind ===0 && '!pl-7'}`}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
