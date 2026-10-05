import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { SplitText } from "./Motion";

export type StoryClip = { src: string; eyebrow: string; title: string; text: string };

/** One pinned video card. Later cards slide up over it; it shrinks back and darkens as they arrive. */
function VideoCard({ clip, accent, index, total, progress }: { clip: StoryClip; accent: string; index: number; total: number; progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const start = index / total;
  const end = (index + 1) / total;
  const scale = useTransform(progress, [start, end], [1, index === total - 1 ? 1 : 0.86]);
  const dim = useTransform(progress, [start, end], [0, index === total - 1 ? 0 : 0.7]);
  const radius = useTransform(progress, [start, end], [index === 0 ? 0 : 48, 40]);
  const flip = index % 2 === 1;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView) v.play().catch(() => {}); else v.pause();
  }, [inView]);

  return (
    <div ref={ref} data-cursor="Watch" className="sticky top-0 h-screen" style={{ zIndex: index + 1 }}>
      <motion.div style={{ scale, borderTopLeftRadius: radius, borderTopRightRadius: radius }} className="relative h-full origin-top overflow-hidden shadow-[0_-30px_80px_-20px_rgba(0,0,0,.8)]">
        <video ref={video} src={clip.src} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />
        <div className={`absolute inset-0 ${flip ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-black/85 via-black/40 to-transparent`} />
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        <span className="absolute left-0 top-0 h-1 w-full" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
        <div className={`relative flex h-full max-w-6xl flex-col justify-center px-8 md:px-16 ${flip ? "ml-auto items-end text-right" : ""}`}>
          <motion.span initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-6 font-display text-7xl font-bold leading-none md:text-9xl" style={{ WebkitTextStroke: `1px ${accent}`, color: "transparent" }}>0{index + 1}</motion.span>
          <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} whileInView={{ opacity: 1, letterSpacing: "0.4em" }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="mb-4 text-xs font-semibold uppercase" style={{ color: accent }}>{clip.eyebrow}</motion.p>
          <h2 className="max-w-2xl font-display text-5xl font-semibold leading-[1.02] text-white md:text-7xl"><SplitText text={clip.title} inView /></h2>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.9 }} className="mt-6 max-w-md text-lg text-white/80">{clip.text}</motion.p>
          <motion.span initial={{ width: 0 }} whileInView={{ width: 120 }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 1 }} className="mt-8 h-[3px] rounded-full" style={{ background: accent }} />
        </div>
      </motion.div>
    </div>
  );
}

/** Three pinned, stacking cinematic video sections. */
export function VideoStory({ clips, accent = "#d4a24c" }: { clips: StoryClip[]; accent?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section ref={ref} data-fx-skip className="relative bg-[var(--fx-dark,#000)]">
      {clips.map((c, i) => <VideoCard key={c.src} clip={c} accent={accent} index={i} total={clips.length} progress={scrollYProgress} />)}
    </section>
  );
}
