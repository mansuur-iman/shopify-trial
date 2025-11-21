// src/components/TwoColumnMarketingSection.jsx

import React from "react";

export default function ProductHero({
  imageUrl,
  imageAlt = "Marketing banner image",
  mainTitle,
  subHeadline,
  children, // Use 'children' for the flexible right-hand content
  // Note: We remove 'products', 'renderStars', 'shortDesc', 'getRating'
  // because the content for the right side (ProductCards, etc.)
  // will be passed via 'children' from the parent page.
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 pb-16">
      {/* Left Column: Banner Image (Dynamic) */}
      <div className="md:col-span-1">
        <img
          loading="lazy"
          src={imageUrl}
          alt={imageAlt}
          className="w-full h-[480px] object-cover rounded-xl shadow-sm"
        />
      </div>

      {/* Right Column: Content (Dynamic Text + Flexible Children) */}
      <div className="md:col-span-2 flex flex-col gap-6">
        <div>
          {/* Main Title (Dynamic) */}
          <h1 className="text-3xl font-[playfair] font-semibold tracking-tight">
            {mainTitle}
          </h1>
          {/* Sub Headline (Dynamic) */}
          <p className="text-gray-600 text-sm mt-1 tracking-wide uppercase">
            {subHeadline}
          </p>
        </div>

        {/* Flexible Content Area (Children) */}
        {children}
      </div>
    </div>
  );
}
