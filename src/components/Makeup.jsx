// src/pages/Skincare.jsx
import { GET_MAKEUP_PRODUCTS } from "../qraphql/queries";
import { useState, useEffect, useMemo } from "react";
import { shopifyFetch } from "../shopify";
import { Star } from "lucide-react";
import React from "react";

import makeupImage from "../assets/makeup.jpg";
import Breadcrumb from "./product/Breadcrumb.jsx";
import ProductHero from "./shop/productHero.jsx";
import ProductCard from "./shop/productCard.jsx";
import ProductGrid from "./shop/productGrid.jsx";
import EndSection from "./shop/EndSection.jsx";

// Memoized ProductCard
const MemoizedProductCard = React.memo(ProductCard);

export default function Makeup() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await shopifyFetch(GET_MAKEUP_PRODUCTS);
        const fetchedProducts = data?.data?.products?.edges?.map(
          (edge) => edge.node
        );
        setProducts(fetchedProducts || []);
      } catch (e) {
        console.error("Fetch Error:", e);
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  // Memoized ratings per product
  const ratings = useMemo(
    () => products.map(() => Math.floor(Math.random() * 3) + 3),
    [products]
  );

  const shortDesc = [
    "Lightweight hydration with a silky finish.",
    "A clean beauty favorite for glowing skin.",
    "Smooth coverage that feels like nothing.",
    "A creamy tint for effortless radiance.",
    "Hydrating formula that lasts all day.",
    "Soft, natural finish with a dewy touch.",
  ];

  const renderStars = (count) =>
    [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < count ? "#000" : "none"}
        stroke="#000"
      />
    ));

  if (error) {
    return (
      <p className="p-8 text-center text-red-600 font-medium">
        Error loading makeup products: {error}
      </p>
    );
  }

  if (isLoading) {
    // Skeleton loader for hero and first two products
    return (
      <div className="max-w-7xl mx-auto p-8 space-y-6">
        <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>
        <div className="grid grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="h-80 bg-gray-200 rounded-xl animate-pulse"
            ></div>
          ))}
        </div>
      </div>
    );
  }

  const collectionTitle = "Makeup";
  const heroProducts = products.slice(0, 2);
  const gridProducts = products.slice(2);

  return (
    <section className="w-full bg-white text-black font-[inter]">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <Breadcrumb productTitle={collectionTitle} />

        {/* ProductHero */}
        <ProductHero
          imageUrl={makeupImage}
          imageAlt={`${collectionTitle} banner`}
          mainTitle={collectionTitle}
          subHeadline="Our best products for healthy, glowing skin."
        >
          <div className="grid grid-cols-2 gap-6">
            {heroProducts.map((product, i) => (
              <MemoizedProductCard
                key={product.id}
                product={product}
                rating={ratings[i]}
                desc={shortDesc[i % shortDesc.length]}
                renderStars={renderStars}
                variant="hero"
                price={
                  product?.priceRange?.minVariantPrice?.amount ||
                  product.variants?.edges?.[0]?.node?.price?.amount
                }
              />
            ))}
          </div>
        </ProductHero>

        {/* ProductGrid */}
        <ProductGrid
          products={gridProducts}
          shortDesc={shortDesc}
          renderStars={renderStars}
          ratings={ratings.slice(2)} // memoized ratings for grid
        />
      </div>

      <EndSection />
    </section>
  );
}
