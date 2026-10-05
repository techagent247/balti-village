import { motion } from "motion/react";
import { Apple, Bike, Gift, Smartphone, Star } from "lucide-react";
import { stockPhoto } from "./stock";

/** "Order from our app" band: animated phone mockup + store buttons. Store links default to the ordering URL until real app links exist. */
export function AppPromo({ name, accent = "#d4a24c", orderUrl, appUrl, iosUrl, androidUrl }: { name: string; accent?: string; orderUrl: string; appUrl?: string | undefined; iosUrl?: string | undefined; androidUrl?: string | undefined }) {
  const perks = [
    { icon: Bike, text: "Track your order live" },
    { icon: Gift, text: "Exclusive app-only offers" },
    { icon: Star, text: "Reorder favourites in one tap" },
  ];
  const ext = (u: string) => (u.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});
  return (
    <section data-fx-skip className="relative overflow-hidden px-6 py-24">
      <motion.div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]" style={{ background: accent }} animate={{ x: [0, 120, 0], y: [0, 60, 0] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em]" style={{ color: accent }}>Order from our app</p>
          <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-6xl">{name}, in your pocket.</h2>
          <p className="mt-5 max-w-md text-lg text-white/70">Skip the queue and the phone call. Order in seconds, pay securely and get notified the moment your food is ready.</p>
          <ul className="mt-8 space-y-4">
            {perks.map((p, i) => (
              <motion.li key={p.text} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.12 }} className="flex items-center gap-3 text-white/85">
                <span className="grid size-9 place-items-center rounded-full" style={{ background: `${accent}26`, color: accent }}><p.icon className="size-4" /></span>
                {p.text}
              </motion.li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            {appUrl && (
              <a href={appUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl px-6 py-3 font-bold text-[var(--fx-on,#000)] transition hover:-translate-y-1 hover:brightness-110" style={{ background: accent }}>
                <Smartphone className="size-6" /><span className="text-left leading-tight"><span className="block text-[10px] uppercase tracking-wider opacity-70">Try it now</span><span className="text-lg">Open the app</span></span>
              </a>
            )}
            <a href={iosUrl ?? appUrl ?? orderUrl} {...ext(iosUrl ?? appUrl ?? orderUrl)} className="flex items-center gap-3 rounded-2xl border border-white/20 bg-black px-5 py-3 text-white transition hover:-translate-y-1 hover:border-white/50">
              <Apple className="size-7" /><span className="text-left leading-tight"><span className="block text-[10px] uppercase tracking-wider text-white/60">Order on</span><span className="text-lg font-semibold">iPhone</span></span>
            </a>
            <a href={androidUrl ?? appUrl ?? orderUrl} {...ext(androidUrl ?? appUrl ?? orderUrl)} className="flex items-center gap-3 rounded-2xl border border-white/20 bg-black px-5 py-3 text-white transition hover:-translate-y-1 hover:border-white/50">
              <Smartphone className="size-7" /><span className="text-left leading-tight"><span className="block text-[10px] uppercase tracking-wider text-white/60">Order on</span><span className="text-lg font-semibold">Android</span></span>
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 80, rotate: 8 }} whileInView={{ opacity: 1, y: 0, rotate: -4 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto">
          <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative h-[560px] w-[280px] rounded-[48px] border-[10px] border-neutral-900 bg-neutral-900 shadow-[0_40px_100px_-20px_rgba(0,0,0,.9)]">
            <div className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
            <div className="relative h-full overflow-hidden rounded-[38px] bg-[#111]">
              <div className="px-5 pb-3 pt-10">
                <p className="text-[10px] uppercase tracking-widest text-white/50">Good evening</p>
                <p className="font-display text-xl text-white">{name}</p>
              </div>
              {[stockPhoto.butterChicken, stockPhoto.biryani, stockPhoto.naan].map((src, i) => (
                <motion.div key={src} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.15 }} className="mx-4 mb-3 flex items-center gap-3 rounded-2xl bg-white/5 p-2">
                  <img src={src} alt="" className="size-14 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="h-2.5 w-24 rounded bg-white/70" />
                    <div className="mt-2 h-2 w-14 rounded bg-white/30" />
                  </div>
                  <span className="grid size-7 place-items-center rounded-full text-sm font-bold text-[var(--fx-on,#000)]" style={{ background: accent }}>+</span>
                </motion.div>
              ))}
              <motion.div animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-x-4 bottom-6 rounded-2xl py-3 text-center text-sm font-bold text-[var(--fx-on,#000)]" style={{ background: accent }}>Checkout · 3 items</motion.div>
            </div>
          </motion.div>
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.2, type: "spring" }} className="absolute -left-10 top-24 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-black shadow-2xl">🛵 On its way · 12 min</motion.div>
        </motion.div>
      </div>
    </section>
  );
}
