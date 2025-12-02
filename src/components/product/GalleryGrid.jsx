import React, { useMemo } from "react";

export default function GalleryGrid({ galleryImages }) {
  // Memoize reviews so they only recompute when galleryImages change
  const reviews = useMemo(
    () =>
      (galleryImages || []).map((img, i) => ({
        name: img.reviewerName || `User ${i + 1}`,
        comment:
          img.reviewComment ||
          "Amazing product! Highly recommend it to everyone looking for quality.",
      })),
    [galleryImages]
  );

  if (!galleryImages || galleryImages.length === 0) return null;

  return (
    <section className="mt-10 max-w-7xl mx-auto px-4 sm:mt-30">
      <h1 className="font-semibold text-2xl font-[playfair] text-center mb-8">
        What People Are Saying
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {galleryImages.map((image, index) => (
          <div
            key={image.id || index}
            className="relative aspect-square overflow-hidden rounded-xl group shadow-lg"
          >
            {/* Image */}
            <img
              loading="lazy" // Lazy load for faster page load
              src={image.url}
              alt={image.altText || `Gallery image ${index + 1}`}
              width={400}
              height={400}
              className="w-full h-full object-cover transform transition-transform duration-500 will-change-transform group-hover:scale-110"
              decoding="async" // Async decoding for performance
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white text-center p-4 transition-opacity duration-500 will-change-opacity">
              <p className="font-semibold text-sm md:text-base mb-1">
                {reviews[index].name}
              </p>
              <p className="text-xs md:text-sm line-clamp-3">
                "{reviews[index].comment}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

GalleryGrid.defaultProps = {
  galleryImages: [],
};
