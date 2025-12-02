import skincareImage from "../../assets/showcase2.webp";
import makeupImage from "../../assets/showcase.webp";

export default function CollectionShowcase() {
  return (
    <section className="w-full px-6 md:px-20 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* SKINCARE */}
        <a
          href="/skincare"
          className="
            relative group overflow-hidden
            rounded-3xl
            h-[360px] md:h-[400px]
            shadow-xl
          "
        >
          <img
            loading="lazy"
            src={skincareImage}
            alt="Skincare"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Text */}
          <div className="absolute bottom-8 left-8 text-white z-10">
            <h2 className="text-3xl md:text-4xl font-bold drop-shadow-lg">
              Skincare
            </h2>
            <p className="mt-2 text-white/90">Glow starts here</p>
            <button className="inline-block mt-4 px-6 py-2 border border-white text-white text-sm tracking-wide">
              Shop Now
            </button>
          </div>
        </a>

        {/* MAKEUP */}
        <a
          href="/makeup"
          className="
            relative group overflow-hidden
            rounded-xl
            h-[300px] md:h-[350px]
            md:mt-10
            shadow-lg
            flex items-end
          "
        >
          <img
            loading="lazy"
            src={makeupImage}
            alt="Makeup"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Text */}
          <div className="absolute bottom-8 left-8 text-white z-10">
            <h2 className="text-3xl md:text-4xl font-bold drop-shadow-lg">
              Makeup
            </h2>
            <p className="mt-2 text-white/90">Define your look</p>
            <button className="inline-block mt-4 px-6 py-2 border border-white text-white text-sm tracking-wide">
              Explore
            </button>
          </div>
        </a>
      </div>
    </section>
  );
}
