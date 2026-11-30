import { useEffect, useRef, useState } from "react";

type Props = {
  /** Base path without size/extension, e.g. "/video/hero" → /video/hero-1080.webm */
  src: string;
  poster: string;
  alt: string;
  className?: string;
  /** Extra classes for the poster and the video, e.g. to reframe the shot per breakpoint */
  mediaClassName?: string;
};

/**
 * Muted background loop for a hero. The poster image is always rendered, so the
 * section looks right before the video loads, when it fails, on data-saver, and
 * for anyone who prefers reduced motion. The video fades in over it once it can play,
 * and pauses while it is scrolled out of view.
 */
export default function HeroVideo({ src, poster, alt, className, mediaClassName = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData;
    return !reduce && !saveData;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [enabled]);

  return (
    <div className={className} aria-hidden={enabled ? undefined : true}>
      <img
        alt={alt}
        src={poster}
        className={`absolute inset-0 w-full h-full object-cover ${mediaClassName}`}
      />
      {enabled && (
        <video
          ref={ref}
          className={`absolute inset-0 w-full h-full object-cover ${mediaClassName} transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
          style={{ opacity: ready ? 1 : 0 }}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          onCanPlay={() => setReady(true)}
          onError={() => setReady(false)}
          aria-hidden="true"
        >
          <source src={`${src}-720.webm`} type="video/webm" media="(max-width: 768px)" />
          <source src={`${src}-720.mp4`} type="video/mp4" media="(max-width: 768px)" />
          <source src={`${src}-1080.webm`} type="video/webm" />
          <source src={`${src}-1080.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
