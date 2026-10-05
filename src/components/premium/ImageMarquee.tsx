import { motion } from "motion/react";
import { useEffect, useRef } from "react";

/** Two rows of photos gliding in opposite directions; pauses on hover. Broken images fall back to stock. */
export function ImageMarquee({ images, fallback }: { images: string[]; fallback: string[] }) {
  const half = Math.ceil(images.length / 2);
  const rows = [images.slice(0, half), images.slice(half)];
  const ref = useRef<HTMLDivElement>(null);
  // Images that failed before hydration never fire React's onError, so sweep for broken ones after mount.
  useEffect(() => {
    const swap = () => ref.current?.querySelectorAll("img").forEach((img, i) => {
      const f = fallback[i % fallback.length];
      if (img.complete && img.naturalWidth === 0 && f && img.src !== f) img.src = f;
    });
    swap();
    const t = window.setTimeout(swap, 2500);
    return () => window.clearTimeout(t);
  }, [fallback]);
  return (
    <div ref={ref} data-fx-skip className="relative space-y-5 overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      {rows.map((row, r) => (
        <motion.div key={r} className="flex w-max gap-5 hover:[animation-play-state:paused]" animate={{ x: r ? ["-50%", "0%"] : ["0%", "-50%"] }} transition={{ duration: 45, ease: "linear", repeat: Infinity }}>
          {[...row, ...row].map((src, i) => (
            <div key={i} data-cursor="View" className="group relative h-56 w-80 shrink-0 overflow-hidden rounded-2xl md:h-72 md:w-[26rem]">
              <img
                src={src}
                alt=""
                onError={(e) => { const f = fallback[(i + r * 3) % fallback.length]; if (f && e.currentTarget.src !== f) e.currentTarget.src = f; }}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60 transition-opacity group-hover:opacity-20" />
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
