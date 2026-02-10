"use client";
import { useReactTable, flexRender, getCoreRowModel } from "@tanstack/react-table";
import styles from "./style.module.scss";

export function DataTable({ columns, data }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className={styles.wrapper}>
    <table className={styles.table}>
      <thead className={styles.thead}>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header, ind) => (
              <th
                key={header.id}
                className={`${styles.headerCell} ${ind === 0 ? styles.firstCell : ''} ${header.column.columnDef.className ? header.column.columnDef.className : ''}`}
              >
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row,index) => (
          <tr key={row.id} className={index !== 0 ? styles.rowBorder : ''}>
            {row.getVisibleCells().map((cell, ind) => (
              <td
                key={cell.id}
                className={`${styles.cell} ${ind === 0 ? styles.firstCell : ''}`}
              >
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
