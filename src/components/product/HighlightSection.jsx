import React, { useMemo } from "react";

export default function HighlightSection({ galleryImages, benefits }) {
  // Memoize the 6th image (index 5)
  const image = useMemo(() => galleryImages?.[5] || null, [galleryImages]);

  // Memoize benefits split into lines
  const benefitLines = useMemo(() => {
    if (!benefits) return [];
    return benefits
      .split(/[.,\n]/)
      .map((line) => line.trim())
      .filter(Boolean);
  }, [benefits]);

  // Conditional rendering comes AFTER hooks
  if (!image) return null;

  return (
    <div className="max-w-7xl mx-auto py-24 px-6 mt-4 sm:mt-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* TEXT COLUMN */}
        <div className="text-center lg:text-left space-y-3">
          {benefitLines.map((line, i) => (
            <p
              key={i}
              className="text-3xl sm:text-4xl font-serif text-gray-800 leading-tight"
            >
              {line}.
            </p>
          ))}
        </div>

        {/* IMAGE COLUMN */}
        <div className="relative w-full h-[600px] overflow-hidden rounded-lg transition-all duration-700 hover:scale-105">
          <img
            src={image.url}
            alt={image.altText || "Product image"}
            height={400}
            width={400}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}

HighlightSection.defaultProps = {
  galleryImages: [],
  benefits: "",
};
