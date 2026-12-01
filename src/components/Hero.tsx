"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // iOS Safari can refuse autoplay until the page sees a gesture or becomes visible.
    const attemptPlay = () => {
      if (video.paused && !pausedByUser.current) video.play().catch(() => {});
    };
    const onVisible = () => document.visibilityState === "visible" && attemptPlay();
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("canplay", attemptPlay);
    document.addEventListener("touchstart", attemptPlay, { once: true, passive: true });
    document.addEventListener("scroll", attemptPlay, { once: true, passive: true });
    document.addEventListener("visibilitychange", onVisible);
    attemptPlay();

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("canplay", attemptPlay);
      document.removeEventListener("touchstart", attemptPlay);
      document.removeEventListener("scroll", attemptPlay);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedByUser.current = false;
      video.play().catch(() => {});
    } else {
      pausedByUser.current = true;
      video.pause();
    }
  };

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero-poster.jpg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, var(--ink) 0%, rgb(22 18 14 / 0.88) 32%, rgb(22 18 14 / 0.35) 65%, rgb(22 18 14 / 0.75) 100%)",
        }}
      />

      <div className="shell relative pb-14 pt-36 md:pb-20">
        <h1 className="type-display max-w-[15ch] text-plaster">
          Remodeling for Palm Beach County homes.
        </h1>

        <p className="measure mt-7 text-lg text-sand md:text-xl">
          Tile and stone, drywall, painting, carpentry, countertops, and
          hardscapes. Based in West Palm Beach since 2014.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/#contact" className="btn">
            Get a free quote
          </Link>
          <Link href="#services" className="link-quiet">
            See what we do
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={togglePlayback}
        className="absolute bottom-5 right-5 flex h-11 items-center gap-2 px-3 text-sm text-sand transition-colors hover:text-plaster md:bottom-8 md:right-10"
      >
        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 1l9 5-9 5z" />}
        </svg>
        {playing ? "Pause video" : "Play video"}
      </button>
    </section>
  );
}
