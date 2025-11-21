// src/pages/Product.jsx
import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useParams } from "react-router"; // Use react-router-dom
import { shopifyFetch } from "../shopify.js";
import { GET_PRODUCT } from "../qraphql/queries";

// Components
import Breadcrumb from "../components/product/Breadcrumb.jsx";
import ProductImages from "../components/product/ProductImages.jsx";
import ProductInfo from "../components/product/ProductInfo.jsx";
import ProductType from "./product/productType.jsx";
import HighlightSection from "../components/product/HighlightSection.jsx";
import IngredientsSection from "../components/product/IngredientsSection.jsx";
import GalleryGrid from "../components/product/GalleryGrid.jsx";
import ProductFaqs from "../components/product/ProductFaqs.jsx";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mainImageUrl, setMainImageUrl] = useState(null);
  const [openSection, setOpenSection] = useState("description");

  // Toggle FAQ / Ingredients / Description sections
  const toggleSection = useCallback(
    (section) => setOpenSection((prev) => (prev === section ? null : section)),
    []
  );

  // Fetch product data
  useEffect(() => {
    if (!id) {
      setError("Missing Product Handle in URL.");
      setIsLoading(false);
      return;
    }

    const loadProduct = async () => {
      try {
        const data = await shopifyFetch(GET_PRODUCT, { handle: id });
        const fetchedProduct = data?.data?.product;

        if (!fetchedProduct) {
          setError("Product not found.");
        } else {
          setProduct(fetchedProduct);
          if (fetchedProduct.images?.edges?.length > 0) {
            setMainImageUrl(fetchedProduct.images.edges[0].node.url);
          }
        }
      } catch (e) {
        console.error("Product Fetch Error:", e);
        setError(e.message || "Unexpected error occurred.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  // Memoized values
  const images = useMemo(() => product?.images?.edges || [], [product?.images]);
  const price = useMemo(
    () => product?.variants?.edges?.[0]?.node?.price?.amount ?? "N/A",
    [product?.variants]
  );
  const vendor = product?.vendor ?? "";

  const metafields = useMemo(
    () => (product?.metafields || []).filter(Boolean),
    [product?.metafields]
  );

  const getMeta = useCallback(
    (key) => metafields.find((m) => m?.key === key)?.value,
    [metafields]
  );

  const galleryImages = useMemo(() => {
    const galleryMeta = metafields.find((m) => m.key === "gallery");
    return (
      galleryMeta?.references?.edges.map((edge) => ({
        url: edge.node.image.url,
        altText: edge.node.image.altText || "",
      })) || []
    );
  }, [metafields]);

  const ingredientDetails = getMeta("ingredientdetail") ?? "";
  const ingredientLines = useMemo(
    () =>
      ingredientDetails
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
    [ingredientDetails]
  );

  const ingredientHeading = ingredientLines?.[0] || "";
  const subtext = ingredientLines?.[1] || "";
  const ingredientDesc = useMemo(
    () => ingredientLines?.slice(2) || [],
    [ingredientLines]
  );

  const detailedDescription = product?.descriptionHtml || product?.description;

  const faqRaw = getMeta("productfaqs");
  const faqs = useMemo(() => {
    if (!faqRaw) return [];
    try {
      return JSON.parse(faqRaw);
    } catch (err) {
      console.error("Invalid JSON in productfaqs metafield:", err);
      return [];
    }
  }, [faqRaw]);

  // Other product details
  const skinType = getMeta("skintype");
  const finish = getMeta("finish");
  const coverage = getMeta("coverage");
  const benefits = getMeta("benefits");
  const ingredients = getMeta("ingredients");
  const howToUse = getMeta("howtouse");
  const vegan = getMeta("vegan");
  const crueltyFree = getMeta("crueltyFree");
  const size = getMeta("size");

  // --- Early returns ---
  if (isLoading)
    return <p className="text-center py-20 font-medium">Loading product...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 py-20 font-medium">
        Error: {error}
      </p>
    );
  if (!product)
    return (
      <p className="text-center py-20 font-medium">
        No product found for handle: {id}
      </p>
    );

  return (
    <section className="bg-white text-black w-full font-[inter]">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <Breadcrumb productTitle={product.title} />

        {/* Product Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 sm:p-8">
          <ProductImages
            product={product}
            mainImageUrl={mainImageUrl}
            setMainImageUrl={setMainImageUrl}
            images={images}
            lazyLoad
          />

          <ProductInfo
            productTitle={product.title}
            productDescription={product.description}
            price={price}
            detailedDescription={detailedDescription}
            howToUse={howToUse}
            ingredients={ingredients}
            benefits={benefits}
            openSection={openSection}
            toggleSection={toggleSection}
          />
        </div>
      </div>

      {/* Product Type / Filters */}
      <ProductType
        vendor={vendor}
        skinType={skinType}
        finish={finish}
        coverage={coverage}
        vegan={vegan}
        crueltyFree={crueltyFree}
        size={size}
      />

      {/* Highlight Section / Gallery */}
      <HighlightSection galleryImages={galleryImages} benefits={benefits} />
      <IngredientsSection
        galleryImages={galleryImages}
        ingredientHeading={ingredientHeading}
        subtext={subtext}
        ingredientDesc={ingredientDesc}
      />
      <GalleryGrid galleryImages={galleryImages} />

      {/* FAQs */}
      <ProductFaqs faqs={faqs} />
    </section>
  );
}
