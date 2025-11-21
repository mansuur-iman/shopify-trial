import { useCallback, useEffect, useState } from "react";
import { shopifyFetch } from "../../shopify";
import { GET_ALL_BESTSELLER, GET_ALL_NEW_ARRIVAL } from "../../qraphql/queries";
import ProductCard from "../shop/productCard.jsx";
import { Star } from "lucide-react";

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("bestseller");
  const [bestseller, setBestseller] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  const shortDesc = [
    "A great product",
    "Top quality",
    "Best seller",
    "Customer favorite",
  ];

  const renderStars = useCallback(
    (rating) =>
      Array(5)
        .fill(0)
        .map((_, i) => (
          <span
            key={i}
            className={i < rating ? "text-yellow-500" : "text-gray-300"}
          >
            <Star
              key={i}
              className={`w-4 h-4 inline ${
                i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
              }`}
            />
          </span>
        )),
    []
  );

  useEffect(() => {
    async function load() {
      try {
        const [best, newA] = await Promise.all([
          shopifyFetch(GET_ALL_BESTSELLER),
          shopifyFetch(GET_ALL_NEW_ARRIVAL),
        ]);

        const assignData = (edges) =>
          edges.slice(0, 8).map((p) => ({
            ...p,
            rating: Math.floor(Math.random() * 2) + 4,
            desc: shortDesc[Math.floor(Math.random() * shortDesc.length)],
          }));

        setBestseller(
          assignData(best?.data?.collection?.products?.edges || [])
        );
        setNewArrivals(
          assignData(newA?.data?.collection?.products?.edges || [])
        );
      } catch (e) {
        console.error("Error loading featured products", e);
      }

      setLoading(false);
    }

    load();
  }, []);

  const products = activeTab === "bestseller" ? bestseller : newArrivals;

  if (loading) return <section className="py-16">Loading…</section>;

  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-8 mb-10 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("bestseller")}
            className={`pb-2 text-lg ${
              activeTab === "bestseller"
                ? "border-b-2 border-black font-semibold"
                : "text-gray-500"
            }`}
          >
            Bestseller
          </button>

          <button
            onClick={() => setActiveTab("new")}
            className={`pb-2 text-lg ${
              activeTab === "new"
                ? "border-b-2 border-black font-semibold"
                : "text-gray-500"
            }`}
          >
            New Arrivals
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {products.map((p) => (
            <ProductCard
              key={p.node.id}
              product={p.node}
              rating={p.rating}
              desc={p.desc}
              renderStars={renderStars}
              variant="default"
              price={
                p.node?.priceRange?.minVariantPrice?.amount ||
                p.node?.variants?.edges?.[0]?.node?.price?.amount
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
