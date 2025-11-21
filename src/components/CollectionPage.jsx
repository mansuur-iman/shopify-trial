// src/pages/CollectionPage.jsx

import { useState, useEffect, useMemo, useCallback } from "react";
import { shopifyFetch } from "../shopify";
import { Star } from "lucide-react";

// Components
import Breadcrumb from "./product/Breadcrumb.jsx";
import ProductHero from "./shop/productHero.jsx";
import ProductCard from "./shop/productCard.jsx";
import ProductGrid from "./shop/productGrid.jsx";
import EndSection from "./shop/EndSection.jsx";

export default function CollectionPage({ query, bannerImage, fallbackTitle }) {
  const [products, setProducts] = useState([]);
  const [collection, setCollection] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch products
  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await shopifyFetch(query);

        const fetchedProducts = data?.data?.collection?.products?.edges?.map(
          (edge) => edge.node
        );

        setProducts(fetchedProducts || []);
        setCollection(data?.data?.collection || null);
      } catch (e) {
        console.error("Fetch Error:", e);
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, [query]);

  // Memoized static data
  const shortDesc = useMemo(
    () => [
      "Intensely hydrating sheet mask.",
      "Detoxifying clay mask for clear skin.",
      "Overnight repair mask for radiance.",
      "Brightening mask with Vitamin C.",
      "Soothing mask for sensitive skin.",
      "Exfoliating peel mask.",
    ],
    []
  );

  const getRating = useCallback(() => Math.floor(Math.random() * 3) + 3, []);

  const renderStars = useCallback(
    (count) =>
      [...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < count ? "#000" : "none"}
          stroke="#000"
        />
      )),
    []
  );

  // Loading / error handling
  if (isLoading)
    return (
      <p className="text-center py-20 font-medium text-gray-500">Loading...</p>
    );
  if (error)
    return (
      <p className="text-center py-20 font-medium text-red-600">
        Error: {error}
      </p>
    );
  if (!products.length)
    return <p className="text-center py-20 font-medium">No products found.</p>;

  const collectionTitle = collection?.title || fallbackTitle;

  return (
    <section className="w-full bg-white text-black font-[inter]">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <Breadcrumb productTitle={collectionTitle} />

        {/* Hero with first 2 products */}
        <ProductHero
          imageUrl={bannerImage}
          imageAlt={`${collectionTitle} banner`}
          mainTitle={collectionTitle}
          subHeadline={`Explore all our ${collectionTitle} selection.`}
        >
          <div className="grid grid-cols-2 gap-6">
            {products.slice(0, 2).map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                rating={getRating()}
                desc={shortDesc[i % shortDesc.length]}
                renderStars={renderStars}
                variant="hero"
                price={
                  product?.priceRange?.minVariantPrice?.amount ||
                  product?.variants?.edges?.[0]?.node?.price?.amount
                }
              />
            ))}
          </div>
        </ProductHero>

        {/* Grid with remaining products */}
        <ProductGrid
          products={products.slice(2)}
          shortDesc={shortDesc}
          renderStars={renderStars}
          getRating={getRating}
        />
      </div>

      <EndSection />
    </section>
  );
}
