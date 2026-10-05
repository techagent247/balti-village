import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { SplitText } from "./Motion";

export type StoryClip = { src: string; eyebrow: string; title: string; text: string };

/** One full-bleed video band: grows from a rounded card to edge-to-edge as you scroll, text parallaxes over it. */
function VideoBand({ clip, accent, flip }: { clip: StoryClip; accent: string; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const inset = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], ["8%", "0%", "0%", "8%"]);
  const radius = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [48, 0, 0, 48]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const clipPath = useTransform(() => `inset(0 ${inset.get()} round ${radius.get()}px)`);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView) v.play().catch(() => {}); else v.pause();
  }, [inView]);

  return (
    <section ref={ref} data-fx-skip className="relative h-[110vh] bg-[var(--fx-dark,#000)]">
      <motion.div style={{ clipPath }} className="sticky top-0 h-screen overflow-hidden">
        <motion.video ref={video} src={clip.src} muted loop playsInline preload="none" style={{ scale }} className="absolute inset-0 h-full w-full object-cover" />
        <div className={`absolute inset-0 ${flip ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-black/85 via-black/40 to-transparent`} />
        <motion.div style={{ y: textY }} className={`relative flex h-full max-w-6xl flex-col justify-center px-8 md:px-16 ${flip ? "ml-auto items-end text-right" : ""}`}>
          <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} whileInView={{ opacity: 1, letterSpacing: "0.4em" }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="mb-4 text-xs font-semibold uppercase" style={{ color: accent }}>{clip.eyebrow}</motion.p>
          <h2 className="max-w-2xl font-display text-5xl font-semibold leading-[1.02] text-white md:text-7xl"><SplitText text={clip.title} inView /></h2>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.9 }} className="mt-6 max-w-md text-lg text-white/80">{clip.text}</motion.p>
          <motion.span initial={{ width: 0 }} whileInView={{ width: 120 }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 1 }} className="mt-8 h-[3px] rounded-full" style={{ background: accent }} />
        </motion.div>
      </motion.div>
    </section>
  );
}

/** Three scroll-driven cinematic video sections. */
export function VideoStory({ clips, accent = "#d4a24c" }: { clips: StoryClip[]; accent?: string }) {
  return <div>{clips.map((c, i) => <VideoBand key={c.src} clip={c} accent={accent} flip={i % 2 === 1} />)}</div>;
}
