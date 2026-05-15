export interface Product {
  id: string;
  name: string;
  code: string;
  barcode?: string;
  descriptionText?: string;
  costPrice: number;
  sellPrice: number;
  stockQuantity: number;
  unit: string;
  category: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const CATEGORIES = [
  "Tất cả",
  "Điện tử",
  "Thức ăn",
  "Đồ uống",
  "Thời trang",
  "Mỹ phẩm",
  "Đồ gia dụng",
  "Khác",
];

export const UNITS = ["cái", "kg", "lít", "hộp", "chai", "gói", "thùng"];

export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStockColor(quantity: number): string {
  if (quantity === 0) return "bg-red-500";
  if (quantity < 10) return "bg-orange-500";
  return "bg-green-500";
}
