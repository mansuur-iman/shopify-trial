import { Link } from "react-router";
import { memo, useCallback, useMemo } from "react";

function MegaMenu({ hoveredCategory, currentCollections, setHoveredCategory }) {
  // Always define hooks before any return
  const handleMouseEnter = useCallback(
    () => setHoveredCategory(hoveredCategory),
    [hoveredCategory, setHoveredCategory]
  );

  const handleMouseLeave = useCallback(
    () => setHoveredCategory(null),
    [setHoveredCategory]
  );

  const subcategoryLinks = useMemo(() => {
    if (!currentCollections?.subcategories) return null;
    return currentCollections.subcategories.map((collection) => (
      <Link
        key={collection.handle}
        to={`/${currentCollections.baseHandle}/${collection.handle}`}
        onClick={handleMouseLeave}
        className="block p-2 text-base text-gray-700 hover:underline"
      >
        {collection.title}
      </Link>
    ));
  }, [currentCollections, handleMouseLeave]);

  const promotionalLinks = useMemo(() => {
    if (!currentCollections?.promotional) return null;
    return currentCollections.promotional.map((collection) => (
      <Link
        key={collection.handle}
        to={`/${currentCollections.baseHandle}/${collection.handle}`}
        onClick={handleMouseLeave}
        className="block p-2 text-base text-gray-700 hover:underline"
      >
        {collection.title}
      </Link>
    ));
  }, [currentCollections, handleMouseLeave]);

  // NOW you can conditionally return
  if (!hoveredCategory) return null;

  return (
    <div
      className="absolute top-full inset-x-0 bg-white border-t border-gray-200 shadow-xl z-50 animate-fade-in-down"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-2xl mx-auto px-4 py-8 flex justify-between">
        <div className="w-1/2">
          <h4 className="text-sm font-bold text-black mb-4">Categories</h4>
          {subcategoryLinks}
        </div>

        <div className="w-1/2">
          <h4 className="text-sm font-bold text-black mb-4">Featured</h4>
          {promotionalLinks}
        </div>
      </div>
    </div>
  );
}

export default memo(MegaMenu);
