import { Check } from "lucide-react";
import React, { useMemo } from "react";

export default function ProductType({
  vendor,
  skinType,
  finish,
  coverage,
  vegan,
  crueltyFree,
  size,
}) {
  // Compute attributes only once
  const attributes = useMemo(
    () =>
      [
        vegan === "true" && { label: "Vegan", color: "green" },
        crueltyFree === "true" && { label: "Cruelty-Free", color: "pink" },
        skinType && { label: `Skin Type: ${skinType}`, color: "gray" },
        size && { label: `Size: ${size}`, color: "gray" },
        vendor && { label: `Vendor: ${vendor}`, color: "gray" },
        finish && { label: `Finish: ${finish}`, color: "gray" },
        coverage && { label: `Coverage: ${coverage}`, color: "gray" },
      ].filter(Boolean),
    [vendor, skinType, finish, coverage, vegan, crueltyFree, size]
  );

  const marqueeItems = useMemo(
    () => [...attributes, ...attributes],
    [attributes]
  );

  return (
    <div className="w-full bg-[#fdfaf6] py-6 overflow-hidden mt-6 sm:mt-16">
      <div className="whitespace-nowrap animate-marquee flex gap-6">
        {marqueeItems.map((attr, i) => (
          <div
            key={attr.label + i}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium shadow-sm flex-shrink-0 ${
              attr.color === "green"
                ? "bg-green-100 text-green-800"
                : attr.color === "pink"
                ? "bg-pink-100 text-pink-800"
                : "bg-gray-100 text-gray-900"
            }`}
          >
            <Check size={16} />
            <span className="capitalize">{attr.label}</span>
          </div>
        ))}
      </div>

      {/* Tailwind Custom Animation (can be moved to global CSS) */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
