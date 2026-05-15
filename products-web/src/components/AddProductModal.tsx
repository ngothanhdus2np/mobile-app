"use client";

import { useState } from "react";
import { Product, CATEGORIES, UNITS } from "@/types/product";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
}

export default function AddProductModal({
  isOpen,
  onClose,
  onSave,
}: AddProductModalProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [barcode, setBarcode] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [stock, setStock] = useState("");
  const [unit, setUnit] = useState("cái");
  const [category, setCategory] = useState("Khác");
  const [descriptionText, setDescriptionText] = useState("");

  const categories = CATEGORIES.filter((c) => c !== "Tất cả");

  const handleSave = () => {
    const cost = parseFloat(costPrice.replace(",", "."));
    const sell = parseFloat(sellPrice.replace(",", "."));
    if (!name || !code || isNaN(sell)) return;

    const product: Product = {
      id: Date.now().toString(),
      name,
      code,
      barcode: barcode || undefined,
      descriptionText: descriptionText || undefined,
      costPrice: isNaN(cost) ? 0 : cost,
      sellPrice: sell,
      stockQuantity: parseInt(stock) || 0,
      unit,
      category,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    onSave(product);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setName("");
    setCode("");
    setBarcode("");
    setCostPrice("");
    setSellPrice("");
    setStock("");
    setUnit("cái");
    setCategory("Khác");
    setDescriptionText("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <button
            onClick={() => { resetForm(); onClose(); }}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Hủy
          </button>
          <h2 className="text-base font-semibold">Thêm sản phẩm</h2>
          <button
            onClick={handleSave}
            disabled={!name || !code || !sellPrice}
            className="text-sm font-semibold text-[#1a2744] disabled:text-gray-300"
          >
            Lưu
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Thông tin cơ bản */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Thông tin cơ bản
            </h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Tên sản phẩm *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
              />
              <input
                type="text"
                placeholder="Mã sản phẩm *"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm"
              />
              <input
                type="text"
                placeholder="Barcode"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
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
                placeholder="Giá bán *"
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

          {/* Mô tả */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Mô tả
            </h3>
            <textarea
              placeholder="Mô tả sản phẩm..."
              value={descriptionText}
              onChange={(e) => setDescriptionText(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#1a2744] focus:ring-1 focus:ring-[#1a2744] outline-none text-sm resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
