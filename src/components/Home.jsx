// src/pages/Home.jsx

import { useEffect, useState } from "react";
import { shopifyFetch } from "../shopify";
import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

import Hero from "../components/home/Hero.jsx";
import Featured from "../components/home/Featured.jsx";
import FeaturedProductsSection from "./home/FeaturedProductSection.jsx";
import CollectionShowcase from "./home/CollectionShowcase.jsx";

import { GET_HOME_DATA } from "../qraphql/queries";

// Lazy-loaded bottom sections
const FeaturedVideos = lazy(() => import("./home/FeaturedVedios.jsx"));
const BrandStory = lazy(() => import("./home/BrandStory.jsx"));
const TestimonialSection = lazy(() => import("./home/TestimonialSection.jsx"));

// Animation variants
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [overlay, setOverlay] = useState(null);

  useEffect(() => {
    async function load() {
      const result = await shopifyFetch(GET_HOME_DATA);
      const page = result?.data?.page;

      // Hero videos
      const videoNodes = page?.herovedios?.references?.nodes || [];
      setVideos(videoNodes);

      // Hero overlay JSON
      const overlayValue = page?.herooverlay?.value || "{}";
      setOverlay(JSON.parse(overlayValue));
    }

    load();
  }, []);

  return (
    <>
      {/* Hero */}
      {videos.length > 0 && overlay && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <Hero videos={videos} overlay={overlay} />
        </motion.div>
      )}

      {/* Top sections */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Featured />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <FeaturedProductsSection />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <CollectionShowcase />
      </motion.div>

      {/* Bottom sections: Lazy-loaded */}
      <Suspense fallback={<div style={{ minHeight: "400px" }} />}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <FeaturedVideos />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <BrandStory />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <TestimonialSection />
        </motion.div>
      </Suspense>
    </>
  );
}
