"use client";

import { useEffect, useRef } from "react";

/**
 * Event footage. Starts muted when it scrolls into view and pauses when it
 * leaves (browsers only allow sound after a tap). Controls stay on so
 * visitors can unmute, pause or scrub. With reduced motion it does not
 * start by itself.
 */
export function AutoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="aspect-[9/16] w-full rounded-2xl border border-line bg-surface object-cover md:max-h-[80vh]"
      controls
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
      <a href={src}>Download the video</a>
    </video>
  );
}
