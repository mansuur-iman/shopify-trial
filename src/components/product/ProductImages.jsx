// src/components/product/ProductImages.jsx
import React from "react";

export default function ProductImages({
  product,
  mainImageUrl,
  setMainImageUrl,
  images,
}) {
  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Vertical thumbnails for desktop */}
      <div className="hidden lg:flex flex-col space-y-3">
        {images.map((edge, index) => (
          <button
            key={index}
            onClick={() => setMainImageUrl(edge.node.url)}
            className={`w-20 h-20 overflow-hidden rounded-md border-2 transition-all duration-150 ${
              mainImageUrl === edge.node.url
                ? "border-black shadow-md"
                : "border-gray-200 hover:border-gray-400"
            }`}
          >
            <img
              src={edge.node.url}
              width={500}
              height={500}
              alt={`${product.title} Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="flex-grow">
        {mainImageUrl ? (
          <img
            src={mainImageUrl}
            alt={product.title}
            className="w-full h-auto object-cover rounded-xl shadow-lg"
          />
        ) : (
          <div className="w-full h-96 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">
            No image available
          </div>
        )}
      </div>

      {/* Horizontal thumbnails for mobile */}
      <div className="flex lg:hidden gap-2 overflow-x-auto mt-4">
        {images.map((edge, index) => (
          <button
            key={index}
            onClick={() => setMainImageUrl(edge.node.url)}
            className={`w-16 h-16 flex-shrink-0 rounded-md border-2 ${
              mainImageUrl === edge.node.url
                ? "border-black shadow-md"
                : "border-gray-200"
            }`}
          >
            <img
              src={edge.node.url}
              alt={`${product.title} thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
