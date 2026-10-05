import type { ReactNode } from "react";
import { motion, useInView, useMotionValue, useSpring, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Word-by-word masked rise; animates on mount (or when in view with `inView`). */
export function SplitText({ text, delay = 0, inView = false, className = "" }: { text: string; delay?: number; inView?: boolean; className?: string }) {
  const words = text.split(" ");
  const trigger = inView ? { whileInView: "show", viewport: { once: true, amount: 0.6 } } : { animate: "show" };
  return (
    <motion.span initial="hide" {...trigger} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            variants={{ hide: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0 } }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.07 }}
          >
            {w}
            {i < words.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 40, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Section heading with animated eyebrow line + split title. */
export function SectionTitle({ eyebrow, title, accent = "#d4a24c", light = false, className = "" }: { eyebrow: string; title: string; accent?: string; light?: boolean; className?: string }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      <div className="mb-4 flex items-center justify-center gap-3">
        <motion.span initial={{ width: 0 }} whileInView={{ width: 40 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} className="h-px" style={{ background: accent }} />
        <span className="text-xs font-semibold uppercase tracking-[0.35em]" style={{ color: accent }}>{eyebrow}</span>
        <motion.span initial={{ width: 0 }} whileInView={{ width: 40 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} className="h-px" style={{ background: accent }} />
      </div>
      <h2 className={`font-display text-4xl font-semibold leading-tight [text-wrap:balance] sm:text-6xl ${light ? "text-white" : ""}`}>
        <SplitText text={title} inView />
      </h2>
    </div>
  );
}

/** Infinite marquee of words. */
export function Marquee({ items, accent = "#d4a24c", dark = true }: { items: string[]; accent?: string; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`relative overflow-hidden py-6 ${dark ? "bg-black" : ""}`} style={{ borderBlock: `1px solid ${accent}40` }}>
      <motion.div className="flex w-max gap-12 whitespace-nowrap font-display text-3xl italic sm:text-4xl" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, ease: "linear", repeat: Infinity }} style={{ color: accent }}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12">{t}<span className="text-base not-italic opacity-60">✦</span></span>
        ))}
      </motion.div>
    </div>
  );
}

/** Number that counts up when visible. */
export function CountUp({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, to, { duration: 2, ease, onUpdate: setV });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}

/** Card that tilts toward the cursor. */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
