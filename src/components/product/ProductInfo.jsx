// src/components/product/ProductInfo.jsx
import React from "react";
import ProductAccordion from "./ProductAccordion";

export default function ProductInfo({
  productTitle,
  productDescription,
  price,

  detailedDescription,
  howToUse,
  ingredients,
  benefits,
  openSection,
  toggleSection,
}) {
  return (
    <div className="lg:pl-10">
      <h1 className="text-3xl font-semibold mb-3 font-[playfair]">
        {productTitle}
      </h1>
      <p className="mb-3">{productDescription}</p>

      <p className="text-lg font-semibold text-gray-900 mt-3 mb-4">${price}</p>
      <button className="mt-4 px-6 py-3 border border-black text-black rounded-full hover:bg-black hover:text-white transition">
        Add to Bag
      </button>

      <ProductAccordion
        detailedDescription={detailedDescription}
        howToUse={howToUse}
        ingredients={ingredients}
        benefits={benefits}
        openSection={openSection}
        toggleSection={toggleSection}
      />
    </div>
  );
}
