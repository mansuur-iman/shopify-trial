import { GET_SKINCARE_PRODUCTS } from "../qraphql/queries";
import { useState, useEffect, useMemo, useCallback } from "react";
import { shopifyFetch } from "../shopify";
import { Star } from "lucide-react";

import skincareImage from "../assets/skincare.webp";

import Breadcrumb from "./product/Breadcrumb.jsx";
import ProductHero from "./shop/productHero.jsx";
import ProductCard from "./shop/productCard.jsx";
import ProductGrid from "./shop/productGrid.jsx";
import EndSection from "./shop/EndSection.jsx";

export default function Skincare() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await shopifyFetch(GET_SKINCARE_PRODUCTS);
        const fetchedProducts =
          data?.data?.products?.edges?.map((edge) => edge.node) || [];
        setProducts(fetchedProducts);
      } catch (e) {
        console.error("Fetch Error:", e);
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  // --- Memoized Helpers ---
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

  if (error)
    return <p className="p-8 text-center text-red-600 font-medium">{error}</p>;
  if (isLoading)
    return <p className="p-8 text-center text-gray-500">Loading...</p>;

  const collectionTitle = "Skincare";

  return (
    <section className="w-full bg-white text-black font-[inter]">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb productTitle={collectionTitle} />

        <ProductHero
          imageUrl={skincareImage}
          imageAlt="Skincare products banner"
          mainTitle={collectionTitle}
          subHeadline="Our best products for healthy, glowing skin."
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
