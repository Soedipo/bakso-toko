export const productFields = [
  // { key: "pick", title: "", type: "checkbox", width: "w-[5%]", showInForm: false, showInTable: true },
  { key: "image", title: "Foto Produk", type: "image", required: true, width: "flex-grow w-4/12 md:w-2/12", showInForm: true, showInTable: true },
  { key: "name", title: "Produk", type: "text", required: true, width: "w-3/12 md:w-2/12", showInForm: true, showInTable: true },
  { key: "description", title: "Deskripsi", type: "text", required: false, width: "w-2/12 hidden md:block", showInForm: true, showInTable: true },
  { key: "category_name", title: "Kategori", type: "select-option", required: true, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "price", title: "Harga", type: "price", required: true, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "stock_quantity", title: "Stok", type: "number", required: true, width: "w-2/12", showInForm: true, showInTable: true },
  { key: "updatedat", title: "Terakhir Diubah", type: "date", required: false, width: "w-[15%] hidden md:block", showInForm: true, showInTable: true },
  { key: "edit", title: "", type: "edit", width: "w-[2.5%]", showInForm: false, showInTable: true },
  { key: "delete", title: "", type: "delete", width: "w-[2.5%]", showInForm: false, showInTable: true },
];

export const categoryFields = [
  // { key: "pick", title: "", type: "checkbox", width: "w-[5%]", showInForm: false, showInTable: true },
  { key: "name", title: "Kategori", type: "text", required: true, width: "w-2/12 flex-grow", showInForm: true, showInTable: true },
  { key: "updatedat", title: "Terakhir Diubah", type: "date", required: false, width: "w-[15%] hidden md:block", showInForm: true, showInTable: true },
  { key: "edit", title: "", type: "edit", width: "w-[2.5%]", showInForm: false, showInTable: true },
  { key: "delete", title: "", type: "delete", width: "w-[2.5%]", showInForm: false, showInTable: true },
];