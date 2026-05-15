"use client";

import { Product, formatVND, getStockColor } from "@/types/product";

interface ProductRowProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
}

export default function ProductRow({
  product,
  onEdit,
  onDelete,
  onToggleStatus,
}: ProductRowProps) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
        !product.isActive ? "opacity-50" : ""
      }`}
    >
      {/* Icon */}
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#1a2744]/10 flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#1a2744]"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>

      {/* Thông tin sản phẩm */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">
          {product.name}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-500">{product.code}</span>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs text-gray-500">{product.category}</span>
        </div>
      </div>

      {/* Giá & tồn kho */}
      <div className="flex-shrink-0 text-right">
        <p className="text-sm font-semibold text-[#1a2744]">
          {formatVND(product.sellPrice)}
        </p>
        <div className="flex items-center justify-end gap-1 mt-0.5">
          <span
            className={`w-1.5 h-1.5 rounded-full ${getStockColor(
              product.stockQuantity
            )}`}
          />
          <span className="text-xs text-gray-500">
            {product.stockQuantity} {product.unit}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex-shrink-0 flex items-center gap-1 ml-2">
        <button
          onClick={() => onToggleStatus(product)}
          className={`p-1.5 rounded-lg hover:bg-gray-200 transition-colors ${
            product.isActive ? "text-orange-500" : "text-green-500"
          }`}
          title={product.isActive ? "Ẩn" : "Hiện"}
        >
          {product.isActive ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          )}
        </button>
        <button
          onClick={() => onEdit(product)}
          className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors text-indigo-500"
          title="Sửa"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(product)}
          className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors text-red-500"
          title="Xóa"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
