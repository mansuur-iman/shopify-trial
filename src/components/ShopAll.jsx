import { GET_ALL_PRODUCTS } from "../qraphql/queries";
import { shopifyFetch } from "../shopify";
import { Link } from "react-router";
import { useState, useEffect, useMemo, useCallback } from "react";
import { ChevronRight, Star } from "lucide-react";
import shopImage from "../assets/shop.jpg";

import Breadcrumb from "./product/Breadcrumb.jsx";
import ProductGrid from "./shop/productGrid.jsx";
import EndSection from "./shop/EndSection.jsx";
import ProductCard from "./shop/productCard.jsx";
import ProductHero from "./shop/productHero.jsx";

export default function ShopAll() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await shopifyFetch(GET_ALL_PRODUCTS);
        const list = data.data?.products?.edges?.map((e) => e.node) || [];
        setProducts(list);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  // --- Memoized helpers ---
  const shortDesc = useMemo(
    () => [
      "Lightweight hydration with a silky finish.",
      "A clean beauty favorite for glowing skin.",
      "Smooth coverage that feels like nothing.",
      "A creamy tint for effortless radiance.",
      "Hydrating formula that lasts all day.",
      "Soft, natural finish with a dewy touch.",
    ],
    []
  );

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

  const getRating = useCallback(() => Math.floor(Math.random() * 3) + 3, []);

  if (isLoading)
    return <p className="text-center py-10 text-gray-500">Loading...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 py-10 font-medium">{error}</p>
    );

  return (
    <section className="w-full bg-white text-black font-[inter]">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb productTitle="Shop All" />

        <ProductHero
          imageUrl={shopImage}
          imageAlt="Shop All Banner"
          mainTitle="Shop All"
          subHeadline="For skin that SHINES"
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
                  product.variants?.edges?.[0]?.node?.price?.amount
                }
              />
            ))}
          </div>
        </ProductHero>

        <ProductGrid
          products={products}
          shortDesc={shortDesc}
          renderStars={renderStars}
          getRating={getRating}
        />
      </div>

      <EndSection />
    </section>
  );
}
