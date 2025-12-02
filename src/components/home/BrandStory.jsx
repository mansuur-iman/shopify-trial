import { useState, useEffect } from "react";
import image1 from "../../assets/br1.webp";
import image2 from "../../assets/br2.webp";
import image3 from "../../assets/br3.webp";

const slides = [
  {
    img: image1,
    title: "Clean beauty, elevated",
    text: "We believe makeup should look good and be good, with ingredients that support your skin – not hide it.",
  },
  {
    img: image2,
    title: "Sustainable from day one",
    text: "We’re committed to reducing waste through recycling partnerships, refillable packaging, and responsible sourcing.",
  },
  {
    img: image3,
    title: "Beauty with purpose",
    text: "Every product is designed to simplify routines, enhance natural beauty, and deliver skincare-level results.",
  },
];

export default function BrandStory() {
  const [current, setCurrent] = useState(0);

  // Auto-advance (optional)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full py-20 px-6 md:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Slider Wrapper */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div
                key={i}
                className="min-w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
              >
                {/* Image */}
                <div>
                  <img
                    src={slide.img}
                    width={400}
                    height={400}
                    loading="lazy"
                    alt={slide.title}
                    className="w-full h-[450px] object-cover rounded-3xl"
                  />
                </div>

                {/* Text */}
                <div>
                  <h2 className="text-4xl md:text-5xl font-semibold mb-4">
                    {slide.title}
                  </h2>
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
                    {slide.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-3 mt-8 justify-center">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                i === current ? "bg-black" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
