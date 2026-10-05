import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, SectionTitle, TiltCard, ScrollWord } from "./Motion";

export type Dish = { name: string; description?: string | null | undefined; price?: string | number | null | undefined; image: string; tag?: string | undefined };

/** Animated signature-dish grid: staggered reveal, tilt, image zoom, price chip. */
export function DishShowcase({ dishes, eyebrow = "Signature dishes", title = "Made to be remembered", accent = "#d4a24c", menuHref, orderHref }: { dishes: Dish[]; eyebrow?: string; title?: string; accent?: string; menuHref?: string; orderHref?: string }) {
  return (
    <section className="relative overflow-hidden bg-[var(--fx-dark,#0d0b09)] px-6 py-28 text-white">
      <motion.div aria-hidden className="pointer-events-none absolute -top-40 left-1/4 h-[500px] w-[700px] rounded-full opacity-20 blur-[120px]" style={{ background: accent }} animate={{ x: [0, 200, -100, 0], y: [0, 80, 40, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full opacity-10 blur-[120px]" style={{ background: accent }} animate={{ x: [0, -220, 0], y: [0, -120, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <ScrollWord text={eyebrow} accent={accent} />
      <SectionTitle eyebrow={eyebrow} title={title} accent={accent} light />
      <div className="relative mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dishes.map((d, i) => (
          <motion.div key={d.name} initial={{ opacity: 0, y: 90, rotateX: 28, scale: 0.92 }} whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.15 }} style={{ transformPerspective: 1000 }}>
            <TiltCard className="group relative h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <motion.img src={d.image} alt={d.name} loading="lazy" data-fx-skip animate={{ scale: [1.05, 1.18, 1.05], x: ["0%", i % 2 ? "-3%" : "3%", "0%"] }} transition={{ duration: 14 + (i % 3) * 3, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 h-full w-full object-cover" />
              <span aria-hidden className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              {d.tag && <span className="absolute left-5 top-5 rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest backdrop-blur-md" style={{ color: accent }}>{d.tag}</span>}
              {d.price != null && d.price !== "" && (
                <span className="absolute right-5 top-5 rounded-full px-3 py-1 text-sm font-bold text-[var(--fx-on,#000)]" style={{ background: accent }}>
                  {typeof d.price === "number" ? `£${d.price.toFixed(2)}` : d.price}
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 z-20 p-6 transition-transform duration-500 group-hover:-translate-y-2">
                <motion.h3 initial={{ opacity: 0, y: 24, letterSpacing: "0.2em" }} whileInView={{ opacity: 1, y: 0, letterSpacing: "0em" }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 + (i % 3) * 0.15 }} className="font-display text-2xl font-semibold">{d.name}</motion.h3>
                <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.7 + (i % 3) * 0.15 }} className="mt-2 line-clamp-2 text-sm text-white/70">{d.description ?? "Freshly prepared to order with hand-ground spices."}</motion.p>
                <span className="mt-4 block h-px w-0 transition-all duration-700 group-hover:w-full" style={{ background: accent }} />
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
      {(menuHref || orderHref) && (
        <Reveal className="mt-14 flex flex-wrap justify-center gap-4">
          {menuHref && <a href={menuHref} className="rounded-full border border-white/30 px-8 py-4 text-sm font-bold uppercase tracking-wider transition hover:bg-white/10">View full menu</a>}
          {orderHref && <a href={orderHref} target={orderHref.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wider text-[var(--fx-on,#000)] transition hover:brightness-110" style={{ background: accent }}>Order now</a>}
        </Reveal>
      )}
    </section>
  );
}

/** Parallax three-column photo strip with a caption. */
export function ParallaxGallery({ images, accent = "#d4a24c", caption }: { images: string[]; accent?: string; caption?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const b = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const cols = [images.filter((_, i) => i % 3 === 0), images.filter((_, i) => i % 3 === 1), images.filter((_, i) => i % 3 === 2)];
  return (
    <section ref={ref} className="relative overflow-hidden bg-[var(--fx-dark,#000)] px-4 py-24">
      {caption && <p className="mb-12 text-center font-display text-3xl italic sm:text-5xl" style={{ color: accent }}>{caption}</p>}
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-3 sm:gap-5">
        {cols.map((col, ci) => (
          <motion.div key={ci} style={{ y: ci === 1 ? b : a }} className="flex flex-col gap-3 sm:gap-5">
            {col.map((src) => (
              <div key={src} className="overflow-hidden rounded-2xl">
                <img src={src} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-110" />
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
