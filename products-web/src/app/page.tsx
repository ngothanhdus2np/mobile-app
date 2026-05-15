"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { sampleProducts } from "@/data/sampleProducts";
import CategoryScroll from "@/components/CategoryScroll";
import ProductRow from "@/components/ProductRow";
import AddProductModal from "@/components/AddProductModal";
import EditProductModal from "@/components/EditProductModal";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Lọc sản phẩm
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === "Tất cả" || product.category === selectedCategory;
    const matchSearch =
      searchText === "" ||
      product.name.toLowerCase().includes(searchText.toLowerCase()) ||
      product.code.toLowerCase().includes(searchText.toLowerCase()) ||
      (product.barcode?.toLowerCase().includes(searchText.toLowerCase()) ?? false);
    return matchCategory && matchSearch;
  });

  // Thêm sản phẩm
  const handleAddProduct = (product: Product) => {
    setProducts([...products, product]);
  };

  // Sửa sản phẩm
  const handleEditProduct = (updatedProduct: Product) => {
    setProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  // Xóa sản phẩm
  const handleDeleteProduct = (product: Product) => {
    if (confirm(`Bạn có chắc muốn xóa "${product.name}"?`)) {
      setProducts(products.filter((p) => p.id !== product.id));
    }
  };

  // Ẩn/Hiện sản phẩm
  const handleToggleStatus = (product: Product) => {
    setProducts(
      products.map((p) =>
        p.id === product.id
          ? { ...p, isActive: !p.isActive, updatedAt: new Date() }
          : p
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-[#1a2744]">Sản phẩm</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-5 h-5 text-[#1a2744]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto px-4 pb-3">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a2744]/20 focus:bg-white border border-transparent focus:border-[#1a2744]/30"
            />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto">
        {/* Categories */}
        <CategoryScroll
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {/* Product List */}
        <div className="bg-white mt-2 rounded-t-xl">
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center text-gray-400">
              <svg
                className="w-12 h-12 mx-auto mb-3 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
              <p className="text-sm">Không tìm thấy sản phẩm</p>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <ProductRow
                key={product.id}
                product={product}
                onEdit={(p) => {
                  setSelectedProduct(p);
                  setShowEditModal(true);
                }}
                onDelete={handleDeleteProduct}
                onToggleStatus={handleToggleStatus}
              />
            ))
          )}
        </div>

        {/* Tổng số */}
        <div className="px-4 py-3 text-center">
          <span className="text-xs text-gray-400">
            {filteredProducts.length} sản phẩm
          </span>
        </div>
      </main>

      {/* Modals */}
      <AddProductModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAddProduct}
      />
      <EditProductModal
        isOpen={showEditModal}
        product={selectedProduct}
        onClose={() => {
          setShowEditModal(false);
          setSelectedProduct(null);
        }}
        onSave={handleEditProduct}
      />
    </div>
  );
}
