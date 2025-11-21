import React, { useEffect, useState, useRef, useCallback } from "react";
import { GET_FEATURED_VEDIOS } from "../../qraphql/queries";
import { shopifyFetch } from "../../shopify";

const FeaturedVideos = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [videos, setVideos] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Refs for all video elements
  const videoRefs = useRef([]);
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  // Fetch videos once
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await shopifyFetch(GET_FEATURED_VEDIOS);
        const videoNodes =
          response?.data?.page?.featuredvedios?.references?.nodes || [];

        const formattedVideos = videoNodes
          .map((node) => {
            const mp4Source = node.sources.find((src) =>
              src.url.endsWith(".mp4")
            );
            if (!mp4Source) return null;
            return { video_url: mp4Source.url };
          })
          .filter(Boolean);

        setVideos(formattedVideos);
        setLoading(false);

        if (formattedVideos.length > 0) {
          const initialCenterIndex = Math.floor(formattedVideos.length / 2);
          setActiveIndex(initialCenterIndex);
        }
      } catch (err) {
        console.error("Error fetching videos:", err);
        setError(err);
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  // Pause all videos except the active one
  const pauseAllExcept = useCallback((keepIndex) => {
    videoRefs.current.forEach((video, i) => {
      if (!video || i === keepIndex) return;
      video.pause();
    });
  }, []);

  // Play active video + scroll into view using requestAnimationFrame
  const updateActiveVideo = useCallback(() => {
    if (!containerRef.current || videos.length === 0) return;

    rafRef.current = requestAnimationFrame(() => {
      const activeVideoWrapper = containerRef.current.children[activeIndex];
      if (!activeVideoWrapper) return;

      // Smooth scroll centered
      activeVideoWrapper.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });

      // Pause all except active
      pauseAllExcept(activeIndex);

      // Play active video
      const activeVideo = videoRefs.current[activeIndex];
      if (activeVideo) activeVideo.play().catch(() => {});
    });
  }, [activeIndex, pauseAllExcept, videos.length]);

  // Trigger update when activeIndex changes
  useEffect(() => {
    updateActiveVideo();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [activeIndex, updateActiveVideo]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      videoRefs.current.forEach((v) => v?.pause());
    };
  }, []);

  const handleVideoClick = (index) => setActiveIndex(index);

  if (loading)
    return <p className="text-center py-10 text-gray-600">Loading videos...</p>;
  if (error)
    return (
      <p className="text-center py-10 text-red-500 font-bold">
        Error loading videos. Check console.
      </p>
    );
  if (videos.length === 0) return null;

  return (
    <section className="featured-videos-section py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="text-4xl font-extrabold text-gray-900 text-center mb-12"
          style={{ fontFamily: "'Story Script', cursive" }}
        >
          Get the look
        </h2>
      </div>

      <div className="max-w-full lg:max-w-7xl mx-auto">
        <div
          ref={containerRef}
          className="flex overflow-x-scroll snap-x snap-mandatory pb-6 px-4 md:px-8"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {videos.map((video, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={index}
                className="snap-center shrink-0 mx-4 transition-all duration-300 ease-in-out"
                onClick={() => handleVideoClick(index)}
              >
                <div
                  ref={(el) =>
                    (videoRefs.current[index] = el?.querySelector("video"))
                  }
                  className={`flex flex-col rounded-xl overflow-hidden bg-white shadow-xl cursor-pointer transition-all duration-300 ease-in-out ${
                    isActive
                      ? "w-[22rem] sm:w-[24rem] shadow-2xl scale-105"
                      : "w-[18rem] sm:w-[20rem] opacity-70"
                  }`}
                >
                  <div className="relative pt-[133%] overflow-hidden">
                    <video
                      src={video.video_url}
                      muted
                      autoPlay={isActive}
                      playsInline
                      preload="metadata"
                      className="absolute top-0 left-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedVideos;
