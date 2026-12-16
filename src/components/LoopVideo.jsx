import { useEffect, useRef } from "react";

// Chhoti si video jo khud chalti hai, bina awaz, aur baar baar (loop) chalti rehti hai.
// Mobile par autoplay ke liye "muted" aur "playsInline" zaroori hain.
export default function LoopVideo({ src, poster, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    video.muted = true; // React kabhi kabhi muted attribute nahi lagata, is liye khud set kiya
    video.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}
