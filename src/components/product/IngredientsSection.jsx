import React, { useMemo } from "react";

export default function IngredientsSection({
  galleryImages,
  ingredientHeading,
  subtext,
  ingredientDesc,
}) {
  const image = useMemo(() => galleryImages?.[6] || null, [galleryImages]);
  const lines = useMemo(() => ingredientDesc || [], [ingredientDesc]);

  if (!image || !ingredientHeading) return null;

  return (
    <div className="w-full bg-[#fdfaf6] py-24 px-6 mt-4 sm:mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* IMAGE COLUMN */}
        <div className="relative w-full h-[600px] rounded-lg overflow-hidden transition-all duration-700 hover:scale-105 hover:rounded-[50%] order-2 lg:order-1">
          <img
            src={image.url}
            alt={image.altText || "Ingredients image"}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={400}
            height={400}
            decoding="async"
          />
        </div>

        {/* TEXT COLUMN */}
        <div className="space-y-6 order-1 lg:order-2">
          <h2 className="text-3xl sm:text-4xl font-serif text-gray-900">
            {ingredientHeading}
          </h2>
          {subtext && (
            <p className="text-lg text-gray-700 leading-relaxed">{subtext}</p>
          )}
          <ul className="space-y-3">
            {lines.map((line, i) => (
              <li
                key={i}
                className="flex items-start text-lg text-gray-700 leading-relaxed"
              >
                <span className="text-green-600 mr-3 mt-1">✓</span>
                <span>{line.replace(/^✓\s*/, "")}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
IngredientsSection.defaultProps = {
  galleryImages: [],
  ingredientDesc: [],
};
