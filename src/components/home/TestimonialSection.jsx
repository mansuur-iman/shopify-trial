import React, { memo } from "react";
import { Link } from "react-router";
import { Star, ArrowRight } from "lucide-react";

// Import images
import image1 from "../../assets/ts1.webp";
import image2 from "../../assets/ts2.webp";
import image3 from "../../assets/ts3.webp";


// Memoized testimonial card for performance
const TestimonialCard = memo(({ testimonial, isCenter }) => {

  const renderStars = 
    (rating) =>
      Array(5)
        .fill(0)
        .map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 inline ${
              i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-400"
            }`}
          />
        ))
    
  

  return (
    <div
      className={`
        relative rounded-2xl overflow-hidden shadow-lg
        transition-transform duration-500 group cursor-pointer
        ${isCenter ? "lg:mt-16" : ""}
      `}
    >
      {/* Image */}
      <div className="h-[400px] w-full overflow-hidden">
        <img
          src={testimonial.image}
          alt={testimonial.productText}
          loading="lazy"
          width={400}
          height={400}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-transparent pointer-events-none"></div>

      <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
        <div className="flex mb-1">
          {renderStars(testimonial.rating)}
        </div>

        <p className="text-xl font-semibold leading-snug mb-4">
          “{testimonial.quote}”
        </p>

        <Link
          to={testimonial.link}
          className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4 hover:opacity-75 pointer-events-auto"
        >
          {testimonial.productText} <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
});


const testimonials = [
  {
    id: 1,
    image: image1,
    quote: "My skin feels deeply hydrated and calm every morning.",
    productText: "Shop Overnight Hydration Mask",
    link: "/product/overnight-hydration-sleeping-mask",
    rating: 4,
  },
  {
    id: 2,
    image: image2,
    quote: "The gentle detox glow I didn’t know I needed.",
    productText: "Shop Charcoal Purity Mask",
    link: "/product/charcoal-purity-mask",
    rating: 5,
  },
  {
    id: 3,
    image: image3,
    quote: "Smooth, refreshing, and leaves my skin feeling new.",
    productText: "Shop Green Tea Detox Mask",
    link: "/product/green-tea-detox-mask",
    rating: 3,
  },
];

export default function TestimonialSection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-20 font-[inter]">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <TestimonialCard
            key={item.id}
            testimonial={item}
            isCenter={index === 1} 
          />
        ))}
      </div>
    </section>
  );
}
