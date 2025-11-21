import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router"; // ensure react-router-dom

export default function PromoBanner({
  banners,
  currentBanner,
  nextBanner,
  prevBanner,
}) {
  // Only render active banner
  const [mainText, actionText] = banners[currentBanner]?.split("_") || ["", ""];

  return (
    <div className="flex justify-center items-center max-w-7xl mx-auto px-4 py-2">
      <button
        onClick={prevBanner}
        className="p-2 rounded hover:bg-gray-100 transition"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="flex-1 text-center h-6 overflow-hidden">
        <p className="text-sm font-medium transition-opacity duration-500">
          {mainText}{" "}
          <Link
            to="/shopall"
            className="underline underline-offset-4 hover:text-gray-700 transition"
          >
            {actionText}
          </Link>
        </p>
      </div>

      <button
        onClick={nextBanner}
        className="p-2 rounded hover:bg-gray-100 transition"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
