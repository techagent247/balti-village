import type { ReactNode } from "react";
import { motion, useInView, useMotionValue, useSpring, animate, useScroll, useVelocity, useTransform, useAnimationFrame } from "motion/react";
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

/** Infinite marquee whose speed and direction follow the user's scroll velocity. */
export function Marquee({ items, accent = "#d4a24c", dark = true }: { items: string[]; accent?: string; dark?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [-1500, 0, 1500], [-6, 1, 6], { clamp: false });
  const dir = useRef(1);
  useAnimationFrame((_, delta) => {
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    let next = base.get() - dir.current * 2.5 * (delta / 1000) * (1 + Math.abs(f));
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    base.set(next);
  });
  const x = useTransform(base, (v) => `${v}%`);
  return (
    <div className={`relative overflow-hidden py-6 ${dark ? "bg-[var(--fx-dark,#000)]" : ""}`} style={{ borderBlock: `1px solid ${accent}40` }}>
      <motion.div className="flex w-max gap-12 whitespace-nowrap font-display text-3xl italic sm:text-5xl" style={{ x, color: accent }}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12">{t}<span className="text-base not-italic opacity-60">✦</span></span>
        ))}
      </motion.div>
    </div>
  );
}

/** Giant outlined word that slides horizontally as the section scrolls past. */
export function ScrollWord({ text, accent = "#d4a24c" }: { text: string; accent?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["25%", "-45%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-45%", "15%"]);
  return (
    <div ref={ref} aria-hidden data-fx-skip className="pointer-events-none select-none overflow-hidden py-6">
      <motion.p style={{ x, WebkitTextStroke: `1.5px ${accent}`, color: "transparent" }} className="whitespace-nowrap font-display text-[18vw] font-bold uppercase leading-none opacity-40">{text} · {text}</motion.p>
      <motion.p style={{ x: x2, color: accent }} className="-mt-[6vw] whitespace-nowrap font-display text-[9vw] italic leading-none opacity-20">{text} · {text} · {text}</motion.p>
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
