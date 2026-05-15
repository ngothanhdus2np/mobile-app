"use client";

import { useState } from "react";
import { Product, CATEGORIES, UNITS } from "@/types/product";

interface EditProductModalProps {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
}

export default function EditProductModal({
  isOpen,
  product,
  onClose,
  onSave,
}: EditProductModalProps) {
  const [name, setName] = useState(product?.name || "");
  const [code, setCode] = useState(product?.code || "");
  const [costPrice, setCostPrice] = useState(
    product?.costPrice.toString() || ""
  );
  const [sellPrice, setSellPrice] = useState(
    product?.sellPrice.toString() || ""
  );
  const [stock, setStock] = useState(
    product?.stockQuantity.toString() || ""
  );
  const [unit, setUnit] = useState(product?.unit || "cái");
  const [category, setCategory] = useState(product?.category || "Khác");
  const [isActive, setIsActive] = useState(product?.isActive ?? true);

  const categories = CATEGORIES.filter((c) => c !== "Tất cả");

  // Reset form khi product thay đổi
  if (product && name === "" && product.name !== "") {
    setName(product.name);
    setCode(product.code);
    setCostPrice(product.costPrice.toString());
    setSellPrice(product.sellPrice.toString());
    setStock(product.stockQuantity.toString());
    setUnit(product.unit);
    setCategory(product.category);
    setIsActive(product.isActive);
  }

  const handleSave = () => {
    if (!product) return;
    const updatedProduct: Product = {
      ...product,
      name,
      code,
      costPrice: parseFloat(costPrice) || product.costPrice,
      sellPrice: parseFloat(sellPrice) || product.sellPrice,
      stockQuantity: parseInt(stock) || product.stockQuantity,
      unit,
      category,
      isActive,
      updatedAt: new Date(),
    };
    onSave(updatedProduct);
    onClose();
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <button
            onClick={onClose}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Hủy
          </button>
          <h2 className="text-base font-semibold">Sửa sản phẩm</h2>
          <button
            onClick={handleSave}
            className="text-sm font-semibold text-[#1a2744]"
          >
            Lưu
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Thông tin */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Thông tin
            </h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Tên sản phẩm"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
              />
              <input
                type="text"
                placeholder="Mã sản phẩm"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
              />
            </div>
          </div>

          {/* Giá */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Giá
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Giá vốn"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
              />
              <input
                type="text"
                placeholder="Giá bán"
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
              />
            </div>
          </div>

          {/* Tồn kho */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Tồn kho
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Số lượng"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
              >
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Phân loại */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Phân loại
            </h3>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Trạng thái */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Trạng thái
            </h3>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">Đang bán</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1a2744]"></div>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
