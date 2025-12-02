import { useState, useEffect } from "react";
import { shopifyFetch } from "../shopify";
import { SEARCH_PRODUCT } from "../qraphql/queries";
import SearchError from "./SearchError";
import ProductCard from "./shop/productCard";

export default function Search({ query }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

useEffect(() => {
  if (!query.trim()) {
    setProducts([]);
    return;
  }

  let isMounted = true; // flag to cancel old fetch

  const fetchProducts = async () => {
    setLoading(true);

    try {
      const data = await shopifyFetch(SEARCH_PRODUCT, { searchItem: query });
      if (isMounted) {
        const fetchedProducts =
          data?.data?.products?.edges?.map((edge) => edge.node) || [];
        setProducts(fetchedProducts);
      }
    } catch (error) {
     setError(error);
    } finally {
     setLoading(false);
    }
  };

  fetchProducts();

  return () => {
    isMounted = false; // cancel the effect if query changes or component unmounts
  };
}, [query]);

  if (loading) return <p>loading product ...</p>;
  if (error) return <p>Error fetching product, try again</p>;
  if (!loading && query.trim() && products.length === 0) return (<SearchError />);

  return (
   <section className="bg-white text-black w-full">
  <div className="max-w-7xl mx-auto py-10 px-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
    {products.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        price={product?.priceRange?.minVariantPrice?.amount || "0"}
        rating={0}
        desc=""
        renderStars={() => null}
        variant="hero"
      />
    ))}
  </div>
</section>

  );
}
