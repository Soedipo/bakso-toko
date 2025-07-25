export const productFields = [
  { key: "pick", title: "", type: "checkbox", width: "w-[5%]", showInForm: false, showInTable: true },
  { key: "image", title: "Foto Produk", type: "image", required: true, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "name", title: "Produk", type: "text", required: true, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "description", title: "Deskripsi", type: "text", required: false, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "category_name", title: "Kategori", type: "select-option", required: true, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "price", title: "Harga", type: "price", required: true, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "stock_quantity", title: "Stok", type: "number", required: true, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "updatedat", title: "Terakhir Diubah", type: "date", required: false, width: "w-[15%]", showInForm: true, showInTable: true },
  { key: "edit", title: "", type: "edit", width: "w-[2.5%]", showInForm: false, showInTable: true },
  { key: "delete", title: "", type: "delete", width: "w-[2.5%]", showInForm: false, showInTable: true },
];

export const categoryFields = [
  { key: "pick", title: "", type: "checkbox", width: "w-[5%]", showInForm: false, showInTable: true },
  { key: "name", title: "Kategori", type: "text", required: true, width: "w-2/12 flex-grow", showInForm: true, showInTable: true },
  { key: "updatedat", title: "Terakhir Diubah", type: "date", required: false, width: "w-[15%]", showInForm: true, showInTable: true },
  { key: "edit", title: "", type: "edit", width: "w-[2.5%]", showInForm: false, showInTable: true },
  { key: "delete", title: "", type: "delete", width: "w-[2.5%]", showInForm: false, showInTable: true },
];

export const paymentDashboardFields = [
  { key: "uuid", title: "ID Transaksi", type: "text", width: "w-[20%]", showInTable: true },
  { key: "user_name", title: "Pembeli", type: "text", width: "w-[15%]", showInTable: true },
  { key: "payment_method", title: "Metode Pembayaran", type: "text", width: "w-[15%]", showInTable: true },
  { key: "status", title: "Status", type: "badge", width: "w-[10%]", showInTable: true },
  { key: "total_items", title: "Total Item", type: "number", width: "w-[10%]", showInTable: true },
  { key: "total_amount", title: "Total Pembayaran", type: "price", width: "w-[15%]", showInTable: true },
  { key: "createdAt", title: "Tanggal", type: "date", width: "w-[15%]", showInTable: true }
];
