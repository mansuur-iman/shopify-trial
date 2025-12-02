import { useEffect, useState } from "react";
import { shopifyFetch } from "../../shopify";
import { GET_FEATURED_COLLECTIONS } from "../../qraphql/queries";
import { Link } from "react-router";

export default function Featured() {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const result = await shopifyFetch(GET_FEATURED_COLLECTIONS);
        const nodes = result?.data?.collections?.edges || [];
        const slicedNodes = nodes.slice(4, 8); // get 5th–8th collections

        const formatted = slicedNodes.map((node, index) => {
          const handle = node.node.handle;
          const prefix = index < 2 ? "/skincare/" : "/makeup/";

          return {
            title: node.node.title,
            link: `${prefix}${handle}`,
            imageUrl: node.node.image?.url,
          };
        });

        setCollections(formatted);
      } catch (error) {
        console.error("Failed to fetch collections:", error);
      }
    }

    load();
  }, []);

  if (collections.length === 0) return null;

  return (
    <section className="py-16 w-full">
      <div className="w-full px-4">
        <div
          className="
          flex sm:grid 
          sm:grid-cols-2 md:grid-cols-4 
          gap-6 
          overflow-x-auto sm:overflow-x-visible
          snap-x snap-mandatory sm:snap-none
          scrollbar-none
        "
        >
          {collections.map((col, index) => (
            <Link
              key={index + col.link}
              to={col.link}
              className="group w-[85%] sm:w-full shrink-0 snap-center"
            >
              <div
                className="
                relative w-full h-[420px]
                overflow-hidden 
                rounded-3xl
                transition-all duration-500
                group-hover:scale-[1.04]
                group-hover:rounded-[140px]
              "
              >
                {/* IMAGE */}
                <img
                  loading="lazy"
                  width={400}
                  height={400}
                  src={col.imageUrl}
                  alt={col.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                {/* ALWAYS VISIBLE OVERLAY CONTENT */}
                <div
                  className="
                    absolute inset-0 bg-black/30 group-hover:bg-black/50
                    flex flex-col items-center justify-center
                    transition-all duration-500
                  "
                >
                  <h3
                    className="text-white text-2xl font-semibold mb-4 tracking-wide text-center"
                    style={{ fontFamily: "'Story Script', cursive" }}
                  >
                    {col.title}
                  </h3>

                  <button
                    className="
                      border border-white 
                      text-white 
                      px-6 py-2 rounded-full text-sm font-medium
                      transition-all duration-300
                      hover:bg-white hover:text-black
                    "
                  >
                    Shop Now
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
