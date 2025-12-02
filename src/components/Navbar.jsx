import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link } from "react-router";

import PromoBanner from "./PromoBanner";
import DesktopLinks from "./DesktopLinks";
import MegaMenu from "./MegaMenu";
import NavbarIcons from "./NavbarIcons";
import MobileMenu from "./MobileMenu";

import { shopifyFetch } from "../shopify";
import { GET_ALL_COLLECTIONS } from "../qraphql/queries";

export default function Navbar({query, setQuery}) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allCategories, setAllCategories] = useState({});
  const [utilityLinks, setUtilityLinks] = useState([]);

  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [currentBanner, setCurrentBanner] = useState(0);

  const banners = useMemo(
    () => [
      "Free shipping on all orders over $50_ Shop Now",
      "Discover our latest collections_ Shop Now",
      "Limited-time offer- 20% off_ Shop Now",
    ],
    []
  );

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentBanner((prev) => (prev + 1) % banners.length),
      5000
    );
    return () => clearInterval(interval);
  }, [banners.length]);

  const nextBanner = useCallback(
    () => setCurrentBanner((prev) => (prev + 1) % banners.length),
    [banners.length]
  );

  const prevBanner = useCallback(
    () =>
      setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length),
    [banners.length]
  );

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await shopifyFetch(GET_ALL_COLLECTIONS);
        if (cancelled) return;

        const collections =
          data?.data?.collections?.edges?.map((e) => e.node) ?? [];

        const grouped = {};
        const utility = [];

        for (const c of collections) {
          const categoryTag = c.categoryTag?.value;
          const groupType = c.groupType?.value;

          if (categoryTag) {
            if (!grouped[categoryTag]) {
              grouped[categoryTag] = { subcategories: [], promotional: [] };
            }

            if (groupType === "subcategory")
              grouped[categoryTag].subcategories.push(c);
            else grouped[categoryTag].promotional.push(c);
          } else if (groupType) {
            utility.push(c);
          }
        }

        setAllCategories(grouped);
        setUtilityLinks(utility);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const topLevelCategories = useMemo(
    () => Object.entries(allCategories),
    [allCategories]
  );

  const currentCollections = useMemo(() => {
    if (!hoveredCategory) {
      return { subcategories: [], promotional: [] };
    }

    return {
      baseHandle: hoveredCategory.toLowerCase(),
      ...allCategories[hoveredCategory],
    };
  }, [hoveredCategory, allCategories]);

  if (isLoading) return <p className="p-4 text-center">Loading...</p>;
  if (error)
    return <p className="p-4 text-center text-red-600">Error loading data.</p>;

  return (
    <header className="w-full bg-white text-black sticky top-0 z-50 shadow-sm">
      <PromoBanner
        banners={banners}
        currentBanner={currentBanner}
        nextBanner={nextBanner}
        prevBanner={prevBanner}
      />

      <nav className="relative font-sans">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-20 items-center">
            <Link
              to="/"
              className="text-3xl font-extrabold text-gray-900 tracking-widest"
              style={{ fontFamily: "'Story Script', cursive" }}
            >
              Glowify
            </Link>

            <DesktopLinks
              utilityLinks={utilityLinks}
              topLevelCategories={topLevelCategories}
              hoveredCategory={hoveredCategory}
              setHoveredCategory={setHoveredCategory}
            />

            <NavbarIcons query = {query} setQuery= {setQuery}/>

            <button
              onClick={() => setIsMenuOpen((o) => !o)}
              className="sm:hidden p-2"
            >
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <MegaMenu
          hoveredCategory={hoveredCategory}
          currentCollections={currentCollections}
          setHoveredCategory={setHoveredCategory}
        />

        <MobileMenu
          isMenuOpen={isMenuOpen}
          utilityLinks={utilityLinks}
          topLevelCategories={topLevelCategories}
          setIsMenuOpen={setIsMenuOpen}
        />
      </nav>
    </header>
  );
}
