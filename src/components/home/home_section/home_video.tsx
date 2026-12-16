"use client";

import { useEffect, useRef } from "react";

type HomeVideoProps = {
  src: string;
  label: string;
  className?: string;
};

export function HomeVideo({ src, label, className }: HomeVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.play().catch(() => {
      // autoplay blocked (e.g. iPhone low power mode), user can still press play
    });
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="auto"
      aria-label={label}
    >
      Your browser does not support the video tag.
    </video>
  );
}