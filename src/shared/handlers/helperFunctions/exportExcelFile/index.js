import * as XLSX from 'xlsx';

export function exportEnquiriesToExcel(data, filename = 'export_file.xlsx') {
  if (!data || !Array.isArray(data) || data.length === 0) {
    console.warn('No enquiry data available to export.');
    return;
  }
  // Prepare excel-friendly JSON
  const excelData = data.map((item) => ({
    "S No": item["S No"] ?? "—",
    "ID": item["ID"] ?? "—",
    "Slug": item["Slug"] ?? "—",
    "Title": item["Title"] ?? "-",
    "Price": item["Price"] ?? "—",
    "Category": item["Category"] ?? "—",
    "Sub Category": item["Sub Category"] ?? "—",
    "Type": item["Type"] ?? "—",
    "Rating": item["Rating"] ?? "—",
    "Stock End Date": item["Stock End Date"] ?? "—",
    "Available": item["Available"] ?? "—",
    "Deleted": item["Deleted"] ?? "—",
    "Created At": item["Created At"] ?? "—",
    "Updated At": item["Updated At"] ?? "—",
  }));

  const worksheet = XLSX.utils.json_to_sheet(excelData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Enquiries');

  XLSX.writeFile(workbook, filename);
}