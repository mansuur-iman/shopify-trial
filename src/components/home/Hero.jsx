import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export default function Hero({ videos, overlay }) {
  const overlayData = overlay?.videos || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // refs for each video element
  const videoRefs = useRef([]);
  const rafRef = useRef(null);

  const total = videos.length;

  const next = useCallback(
    () => setCurrentIndex((i) => (i + 1) % total),
    [total]
  );
  const prev = useCallback(
    () => setCurrentIndex((i) => (i - 1 + total) % total),
    [total]
  );

  // toggle play/pause
  const togglePlay = () => {
    const video = videoRefs.current[currentIndex];
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      // ensure only current plays
      pauseAllExcept(currentIndex);
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  // Pause every video except index `keep`
  function pauseAllExcept(keep) {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i !== keep) {
        try {
          v.pause();
        } catch (e) {
          console.error("video pause failed", e);
        }
      }
    });
  }

  // Progress loop using RAF (reads current video each frame)
  const progressLoop = useCallback(
    function loop() {
      const video = videoRefs.current[currentIndex];
      if (video && video.duration) {
        const pct = (video.currentTime / video.duration) * 100;
        setProgress(Number.isFinite(pct) ? pct : 0);
      } else {
        setProgress(0);
      }
      rafRef.current = requestAnimationFrame(loop);
    },
    [currentIndex]
  );

  // Ensure only current video plays and attach ended handler + start progress RAF
  useEffect(() => {
    // Pause all except current (defensive)
    pauseAllExcept(currentIndex);

    const current = videoRefs.current[currentIndex];
    if (!current) return;

    // If isPlaying, play the current video
    if (isPlaying) {
      current.play().catch(() => {});
    } else {
      current.pause();
    }

    // ended handler -> go to next
    const onEnded = () => next();
    current.addEventListener("ended", onEnded);

    // Start RAF progress loop
    // cancel any previous
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(progressLoop);

    // cleanup when index or isPlaying changes or unmount
    return () => {
      current.removeEventListener("ended", onEnded);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isPlaying, next, progressLoop]);

  // When component unmounts, cleanup RAF and pause all videos
  useEffect(() => {
    const videos = videoRefs.current; // snapshot of current value

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      videos.forEach((v) => {
        try {
          v?.pause();
        } catch (e) {
          console.error("video pause failed", e);
        }
      });
    };
  }, []);

  if (!videos?.length) return null;

  return (
    <div className="relative w-full h-[90vh] overflow-hidden bg-black">
      {/* ALL videos rendered ONCE, stacked absolutely and swapped by opacity */}
      {videos.map((video, i) => (
        <video
          key={i}
          ref={(el) => (videoRefs.current[i] = el)}
          src={video.sources?.[0]?.url}
          // stacked absolute and faded in/out via opacity
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            i === currentIndex
              ? "opacity-100 z-10"
              : "opacity-0 z-0 pointer-events-none"
          }`}
          muted
          playsInline
          preload="metadata"
        />
      ))}

      {/* OVERLAY (only visible overlay content is read by CSS classes above) */}
      <div className="absolute inset-0 flex items-center px-6 md:px-20 pointer-events-none z-20">
        {overlayData.map((item, i) => (
          <div
            key={i}
            className={`absolute transition-all duration-700 ${
              i === currentIndex
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-white max-w-xl">
              {item.title}
            </h1>
            <p className="text-lg md:text-2xl mt-4 text-white/80 max-w-xl">
              {item.subtitle}
            </p>
            {item.ctaText && (
              <a
                href={item.ctaLink}
                className="inline-block mt-6 px-7 py-3 bg-white text-black rounded-md pointer-events-auto"
              >
                {item.ctaText}
              </a>
            )}
          </div>
        ))}
      </div>

      {/* DOTS */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-3 h-3 rounded-full transition ${
              i === currentIndex ? "bg-white" : "bg-white/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* CONTROLS */}
      <div className="hidden md:flex absolute bottom-6 right-6 gap-4 z-20">
        <button
          onClick={togglePlay}
          className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur rounded-full"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause color="#fff" /> : <Play color="#fff" />}
        </button>

        <button
          onClick={prev}
          className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur rounded-full"
          aria-label="Previous"
        >
          <ChevronLeft color="#fff" />
        </button>

        <button
          onClick={next}
          className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur rounded-full"
          aria-label="Next"
        >
          <ChevronRight color="#fff" />
        </button>
      </div>

      {/* PROGRESS BAR (re-integrated) */}
      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-white/30 z-10">
        <div
          className="h-full bg-white transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
