import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { SplitText } from "./Motion";

export type HeroSlide = { src: string; poster?: string | undefined; eyebrow: string; title: string; subtitle?: string | undefined };

type Props = {
  slides: HeroSlide[];
  logo?: string | undefined;
  /** Crisp text/SVG logo — preferred over a low-res image. */
  logoNode?: ReactNode;
  logoAlt?: string;
  accent?: string;
  actions?: ReactNode;
  footnote?: ReactNode;
  interval?: number;
};

/** Full-bleed cinematic hero: three crossfading videos, animated headline per slide, progress bars. */
export function VideoHero({ slides, logo, logoNode, logoAlt = "", accent = "#d4a24c", actions, footnote, interval = 8000 }: Props) {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => clearTimeout(t);
  }, [index, interval, slides.length]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === index) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [index]);

  const slide = slides[index] ?? slides[0]!;

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-black text-white">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <motion.video
            key={s.src}
            ref={(el) => { videos.current[i] = el; }}
            src={s.src}
            poster={s.poster}
            muted
            loop
            playsInline
            autoPlay={i === 0}
            preload={i === 0 ? "auto" : "metadata"}
            aria-hidden
            initial={false}
            animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1.08 : 1 }}
            transition={{ opacity: { duration: 1.4 }, scale: { duration: interval / 1000 + 1.4, ease: "linear" } }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.25),rgba(0,0,0,.85))]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative mx-auto w-full max-w-6xl px-6 pb-28 pt-32 text-center">
        {logoNode && (
          <motion.div initial={{ opacity: 0, y: -20, filter: "blur(12px)", scale: 0.9 }} animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="mb-6">
            {logoNode}
          </motion.div>
        )}
        {logo && (
          <motion.img
            src={logo}
            alt={logoAlt}
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-8 h-20 w-auto drop-shadow-[0_8px_30px_rgba(0,0,0,.6)] sm:h-24"
          />
        )}
        <AnimatePresence mode="wait">
          <motion.div key={index} exit={{ opacity: 0, y: -24, filter: "blur(8px)" }} transition={{ duration: 0.5 }}>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="mb-5 text-xs font-semibold uppercase sm:text-sm"
              style={{ color: accent }}
            >
              {slide.eyebrow}
            </motion.p>
            <h1 className="mx-auto max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight [text-wrap:balance] sm:text-7xl lg:text-8xl">
              <SplitText text={slide.title} delay={0.15} />
            </h1>
            {slide.subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="mx-auto mt-6 max-w-xl text-base text-white/80 [text-wrap:pretty] sm:text-lg"
              >
                {slide.subtitle}
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>

        {actions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            {actions}
          </motion.div>
        )}
        {footnote && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="mt-6 text-sm text-white/70">
            {footnote}
          </motion.div>
        )}
      </motion.div>

      <div className="absolute bottom-8 left-1/2 flex w-[min(90%,420px)] -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <button key={s.src} onClick={() => setIndex(i)} aria-label={`Show video ${i + 1}`} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
            {i === index && (
              <motion.span
                className="block h-full rounded-full"
                style={{ background: accent }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: interval / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

/** Primary CTA styled for the hero. */
export function HeroButton({ href, children, accent = "#d4a24c", ghost = false, external = false }: { href: string; children: ReactNode; accent?: string; ghost?: boolean; external?: boolean }) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wider ${ghost ? "border border-white/40 text-white backdrop-blur-md hover:bg-white/10" : "text-[var(--fx-on,#000)] shadow-[0_10px_40px_-10px_rgba(0,0,0,.6)]"}`}
      style={ghost ? {} : { background: accent }}
    >
      {!ghost && <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </motion.a>
  );
}
