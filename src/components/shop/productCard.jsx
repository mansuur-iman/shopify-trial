// src/components/shop/ProductCard.jsx
import React, { useMemo } from "react";
import { Link } from "react-router";

export default function ProductCard({
  product,
  rating,
  desc,
  renderStars,
  variant = "default",
  price,
}) {
  const imgs = product.images?.edges || [];
  const primaryImg = imgs?.[0]?.node?.url;
  const hoverImg = imgs?.[1]?.node?.url;

  // Memoize stars to prevent re-rendering every time
  const starElements = useMemo(
    () => renderStars(rating),
    [rating, renderStars]
  );

  return (
    <div className="group flex flex-col justify-between rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
      <Link
        to={`/product/${product.handle}`}
        className="flex flex-col flex-grow"
      >
        {/* IMAGE */}
        <div
          className={`relative w-full ${
            variant === "hero" ? "h-72" : "h-64"
          } bg-[#fafafa] overflow-hidden`}
        >
          {primaryImg && (
            <img
              src={primaryImg}
              alt={product.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-105"
            />
          )}

          {hoverImg && (
            <img
              src={hoverImg}
              alt={`${product.title} alternate`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
            />
          )}
        </div>

        {/* CONTENT */}
        <div className="flex flex-col flex-grow justify-between px-4 py-4">
          <div>
            <div className="flex gap-1 mb-1">{starElements}</div>

            <h3 className="font-medium text-gray-900 tracking-tight mb-1 line-clamp-1">
              {product.title}
            </h3>

            <p className="text-gray-500 text-sm leading-snug line-clamp-1 mb-2">
              {desc}
            </p>

            <p className="text-[15px] font-semibold text-gray-900 mb-1">
              ${price}
            </p>
          </div>
        </div>
      </Link>

      {/* ADD TO BAG */}
      <div className="px-4 pb-4">
        <button className="w-full border border-gray-900 py-2 text-sm rounded-full hover:bg-black hover:text-white transition-colors duration-300">
          Add to Bag
        </button>
      </div>
    </div>
  );
}
