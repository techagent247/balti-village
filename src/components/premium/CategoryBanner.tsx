import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** Wide cinematic photo banner for a menu category: parallax image, wipe-in reveal, sliding title. */
export function CategoryBanner({ title, image, accent = "#d4a24c", subtitle }: { title: string; image: string; accent?: string; subtitle?: string | undefined }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  return (
    <motion.div
      ref={ref}
      data-fx-skip
      initial={{ clipPath: "inset(0 100% 0 0 round 20px)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0 round 20px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mb-6 h-44 overflow-hidden rounded-[20px] md:h-60"
    >
      <motion.img src={image} alt="" loading="lazy" style={{ y }} className="absolute inset-0 h-[130%] w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
      <div className="relative flex h-full flex-col justify-end p-6 md:p-10">
        <motion.span initial={{ width: 0 }} whileInView={{ width: 56 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.8 }} className="mb-3 h-[3px] rounded-full" style={{ background: accent }} />
        <motion.h2
          initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl font-bold text-white md:text-5xl"
        >
          {title}
        </motion.h2>
        {subtitle && <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.7 }} className="mt-1 text-sm text-white/75">{subtitle}</motion.p>}
      </div>
    </motion.div>
  );
}
