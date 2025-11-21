import React, { useCallback, useMemo } from "react";
import { Link } from "react-router";

function MobileMenu({
  isMenuOpen,
  utilityLinks,
  topLevelCategories,
  setIsMenuOpen,
}) {
  // 1️⃣ Stable close handler — avoids re-renders for children
  const closeMenu = useCallback(() => setIsMenuOpen(false), [setIsMenuOpen]);

  // 2️⃣ Precompute all merged category lists only once per category change
  const computedCategories = useMemo(() => {
    return topLevelCategories.map(([categoryTag, collections]) => {
      const merged = [...collections.subcategories, ...collections.promotional];
      return { categoryTag, merged };
    });
  }, [topLevelCategories]);

  // 3️⃣ If closed, skip rendering completely (best performance)
  if (!isMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b">
        <h2 className="text-2xl font-bold text-gray-900">Menu</h2>
        <button
          onClick={closeMenu}
          className="text-gray-700 hover:text-black text-2xl font-bold"
        >
          ×
        </button>
      </div>

      <div className="px-6 py-4">
        {/* Utility Links */}
        <div className="mb-6">
          {utilityLinks.map((link) => (
            <Link
              key={link.handle}
              to={`/collections/${link.handle}`}
              onClick={closeMenu}
              className="block text-lg font-medium text-gray-800 py-3 border-b hover:text-black transition"
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Categories */}
        <div>
          {computedCategories.map(({ categoryTag, merged }) => (
            <div key={categoryTag} className="mb-6">
              <h3 className="text-gray-900 font-semibold text-lg mb-2">
                {categoryTag}
              </h3>

              <div className="pl-4 border-l border-gray-200">
                {merged.map((collection) => (
                  <Link
                    key={collection.handle}
                    to={`/collections/${collection.handle}`}
                    onClick={closeMenu}
                    className="block text-gray-700 text-base py-2 hover:text-black transition"
                  >
                    {collection.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8">
          <Link
            to="/shopall"
            onClick={closeMenu}
            className="block text-center text-white bg-gray-900 py-3 rounded-lg text-lg font-medium hover:bg-black transition"
          >
            Shop All
          </Link>
        </div>
      </div>
    </div>
  );
}

export default React.memo(MobileMenu);
