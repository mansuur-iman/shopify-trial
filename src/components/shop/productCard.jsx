import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../helper/useCart";

export default function ProductCard({ product, rating, desc, renderStars }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Images
  const imgs = product.images?.edges || [];
  const primaryImg = imgs?.[0]?.node?.url || "";
  const hoverImg = imgs?.[1]?.node?.url || primaryImg;

  // Default variant
  const defaultVariant = product.variants?.edges?.[0]?.node;
  if (!defaultVariant) {
    console.error("No variants found for product:", product.id);
  }
  const price = defaultVariant?.price?.amount ?? 0;

  const handleAddToCart = async () => {
    if (!defaultVariant?.id) return alert("Variant missing");

    setLoading(true);
    try {
      // Only send the necessary fields
      await addToCart(
        {
          variantId: defaultVariant.id, // required by CartContext
          title: product.title,
          image: primaryImg,
        },
        1 // quantity = 1
      );
      navigate("/cart"); // optional: go to cart
    } catch (err) {
      console.error("Failed to add to cart:", err);
      alert("Could not add item to cart. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const starElements = useMemo(() => renderStars(rating), [rating, renderStars]);

  return (
    <div className="group flex flex-col justify-between rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
      <Link to={`/product/${product.handle}`} className="flex flex-col grow">
        <div className="relative w-full h-64 bg-[#fafafa] overflow-hidden">
          {primaryImg && (
            <img
              src={primaryImg}
              alt={product.title}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-105"
            />
          )}
          {hoverImg && (
            <img
              src={hoverImg}
              alt={`${product.title} hover`}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
            />
          )}
        </div>

        <div className="flex flex-col grow justify-between px-4 py-4">
          <div>
            <div className="flex gap-1 mb-1">{starElements}</div>
            <h3 className="font-medium text-gray-900 tracking-tight mb-1 line-clamp-1">{product.title}</h3>
            <p className="text-gray-500 text-sm leading-snug line-clamp-1 mb-2">{desc}</p>
            <p className="text-[15px] font-semibold text-gray-900 mb-1">${Number(price).toFixed(2)}</p>
          </div>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <button
          onClick={handleAddToCart}
          disabled={loading}
          className={`w-full border border-gray-900 py-2 text-sm rounded-full transition-colors duration-300 ${
            loading ? "bg-gray-300 text-gray-600 cursor-not-allowed" : "hover:bg-black hover:text-white"
          }`}
        >
          {loading ? "Adding..." : "Add to Bag"}
        </button>
      </div>
    </div>
  );
}
