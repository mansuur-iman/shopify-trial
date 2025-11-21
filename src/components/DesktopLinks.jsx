import { Link } from "react-router";
import { ChevronDown } from "lucide-react";

export default function DesktopLinks({
  utilityLinks,
  topLevelCategories,
  hoveredCategory,
  setHoveredCategory,
}) {
  return (
    <div className="hidden sm:flex sm:space-x-8 items-center">
      {utilityLinks.map((link) => {
        let targetPath =
          link.title === "All Favorites"
            ? "/favorites"
            : link.title === "Bestseller"
            ? "/bestseller"
            : link.title === "New Arrivals"
            ? "/new"
            : `/${link.handle}`;

        return (
          <Link
            key={link.handle}
            to={targetPath}
            className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-700 hover:text-black hover:underline underline-offset-4"
          >
            {link.title}
          </Link>
        );
      })}

      {topLevelCategories.map(([categoryTag]) => (
        <div
          key={categoryTag}
          className="h-full flex items-center"
          onMouseEnter={() => setHoveredCategory(categoryTag)}
        >
          <Link
            to={`/${categoryTag.toLowerCase()}`}
            className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
              hoveredCategory === categoryTag
                ? "text-black hover:underline underline-offset-4"
                : "text-gray-700 hover:text-black hover:underline underline-offset-4"
            }`}
          >
            {categoryTag}
            <ChevronDown
              className={`w-4 h-4 ml-1 transition-transform ${
                hoveredCategory === categoryTag ? "rotate-180" : ""
              }`}
            />
          </Link>
        </div>
      ))}

      <Link
        to="/shopall"
        className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-700 hover:text-black hover:underline underline-offset-4"
      >
        Shop
      </Link>
    </div>
  );
}
