"use client";

import { CATEGORIES } from "@/types/product";

interface CategoryScrollProps {
  selectedCategory: string;
  onSelect: (category: string) => void;
}

export default function CategoryScroll({
  selectedCategory,
  onSelect,
}: CategoryScrollProps) {
  return (
    <div className="overflow-x-auto scrollbar-hide border-b border-gray-100">
      <div className="flex gap-2 px-4 py-3">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
              selectedCategory === category
                ? "bg-[#1a2744] text-white font-semibold"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
