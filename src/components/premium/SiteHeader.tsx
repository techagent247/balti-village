import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";

export type NavItem = { label: string; href: string };

/** Fixed glass header: transparent over the hero, solid on scroll, animated mobile menu. */
export function SiteHeader({ brand, nav, phone, orderUrl, accent = "#d4a24c" }: { brand: ReactNode; nav: NavItem[]; phone?: string | undefined; orderUrl: string; accent?: string }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const ext = orderUrl.startsWith("http");
  return (
    <>
      <motion.header
        data-fx-skip
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-500 ${solid ? "bg-black/80 py-3 shadow-2xl backdrop-blur-xl" : "bg-gradient-to-b from-black/70 to-transparent py-5"}`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-6 px-6">
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((n, i) => (
              <motion.a key={n.href} href={n.href} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.07 }} className="group relative text-xs font-semibold uppercase tracking-[0.2em] text-white/85 hover:text-white">
                {n.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full" style={{ background: accent }} />
              </motion.a>
            ))}
          </nav>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-11 place-items-center justify-self-start rounded-full border border-white/30 lg:hidden"><Menu className="size-5" /></button>
          <motion.a href="/" aria-label="Home" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className={`flex justify-center transition-transform duration-500 ${solid ? "scale-90" : ""}`}>{brand}</motion.a>
          <div className="flex items-center justify-end gap-4">
            {phone && <a href={`tel:${phone.replace(/\s/g, "")}`} className="hidden items-center gap-2 text-xs tracking-widest text-white/80 hover:text-white xl:flex"><Phone className="size-3.5" />{phone}</a>}
            <a href={orderUrl} target={ext ? "_blank" : undefined} rel="noreferrer" className="rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[var(--fx-on,#000)] transition hover:brightness-110 sm:px-5 sm:text-xs" style={{ background: accent }}>Order<span className="hidden sm:inline"> online</span></a>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "circle(0% at 100% 0%)" }} animate={{ clipPath: "circle(150% at 100% 0%)" }} exit={{ clipPath: "circle(0% at 100% 0%)" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 z-[70] flex flex-col bg-[var(--fx-dark,#0d0b09)] p-6 text-white">
            <div className="flex items-center justify-between">{brand}<button onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full border border-white/30"><X className="size-5" /></button></div>
            <nav className="mt-12 flex flex-col">
              {nav.map((n, i) => (
                <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.07 }} className="border-b border-white/10 py-4 font-display text-4xl">{n.label}</motion.a>
              ))}
            </nav>
            <a href={orderUrl} target={ext ? "_blank" : undefined} rel="noreferrer" className="mt-auto rounded-full py-4 text-center font-bold uppercase tracking-wider text-[var(--fx-on,#000)]" style={{ background: accent }}>Order online</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
