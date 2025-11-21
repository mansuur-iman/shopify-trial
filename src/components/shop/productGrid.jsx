import ProductCard from "./productCard.jsx";

export default function ProductGrid({
  products,
  shortDesc,
  renderStars,
  getRating,
}) {
  return (
    <div className="px-4 pb-24">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {products.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            rating={getRating}
            desc={shortDesc[i % shortDesc.length]}
            renderStars={renderStars}
            variant="grid"
            price={
              product?.priceRange?.minVariantPrice?.amount ||
              product.variants?.edges?.[0]?.node?.price?.amount
            }
          />
        ))}
      </div>
    </div>
  );
}
