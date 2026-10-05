import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { AppPromo } from "./AppPromo";

export type FooterProps = {
  logo: ReactNode;
  name: string;
  tagline: string;
  address: string[];
  hours?: string[] | undefined;
  phones: string[];
  email?: string | undefined;
  links: { label: string; href: string }[];
  socials?: { instagram?: string | undefined; facebook?: string | undefined } | undefined;
  orderUrl: string;
  accent?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

function Col({ title, children, i, accent }: { title: string; children: ReactNode; i: number; accent: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.1 }}>
      <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.3em]" style={{ color: accent }}>{title}</h3>
      <div className="space-y-3 text-sm text-white/75">{children}</div>
    </motion.div>
  );
}

function Row({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 shrink-0 text-white/50">{icon}</span>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}

/** Shared premium footer: logo + tagline, visit, contact, explore, and a clean bottom bar. */
export function SiteFooter({ logo, name, tagline, address, hours, phones, email, links, socials, orderUrl, accent = "#d4a24c" }: FooterProps) {
  const ext = orderUrl.startsWith("http");
  return (
    <footer data-fx-skip className="relative z-40 overflow-hidden bg-[var(--fx-dark,#0b0908)] text-white shadow-[0_-30px_80px_-20px_rgba(0,0,0,.8)]">
      <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
      <AppPromo name={name} accent={accent} orderUrl={orderUrl} appUrl={import.meta.env["VITE_KHAJA_APP_URL"] as string | undefined} />

      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="mb-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:p-10"
        >
          <div>
            <p className="font-display text-3xl md:text-4xl">Hungry? We're ready when you are.</p>
            <p className="mt-2 text-white/60">Order online for delivery or collection, or call us.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={orderUrl} target={ext ? "_blank" : undefined} rel="noreferrer" className="rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--fx-on,#000)] transition hover:brightness-110" style={{ background: accent }}>Order online</a>
            {phones[0] && <a href={`tel:${phones[0].replace(/\s/g, "")}`} className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition hover:bg-white/10">Call {phones[0]}</a>}
          </div>
        </motion.div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
            <div className="mb-5">{logo}</div>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">{tagline}</p>
            {(socials?.instagram || socials?.facebook) && (
              <div className="mt-6 flex gap-3">
                {socials.instagram && <a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-white/20 transition hover:border-white/60"><Instagram className="size-4" /></a>}
                {socials.facebook && <a href={socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full border border-white/20 transition hover:border-white/60"><Facebook className="size-4" /></a>}
              </div>
            )}
          </motion.div>

          <Col title="Visit" i={1} accent={accent}>
            <Row icon={<MapPin className="size-4" />}>{address.map((l) => <span key={l} className="block">{l}</span>)}</Row>
            {hours && hours.length > 0 && <Row icon={<Clock className="size-4" />}>{hours.map((l) => <span key={l} className="block">{l}</span>)}</Row>}
          </Col>

          <Col title="Contact" i={2} accent={accent}>
            {phones.map((p) => (
              <Row key={p} icon={<Phone className="size-4" />}><a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-white">{p}</a></Row>
            ))}
            {email && <Row icon={<Mail className="size-4" />}><a href={`mailto:${email}`} className="break-all hover:text-white">{email}</a></Row>}
          </Col>

          <Col title="Explore" i={3} accent={accent}>
            {links.map((l) => <a key={l.href + l.label} href={l.href} className="block transition hover:translate-x-1 hover:text-white">{l.label}</a>)}
          </Col>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none overflow-x-clip px-6 pb-8 pt-4">
        <p className="mx-auto max-w-7xl whitespace-nowrap text-center font-display font-bold uppercase leading-[1.1] tracking-tight" style={{ WebkitTextStroke: `1px ${accent}55`, color: "transparent", fontSize: `min(${(88 / (name.length * 0.72)).toFixed(2)}vw, 11rem)` }}>{name}</p>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 pb-28 text-xs text-white/50 sm:flex-row sm:pb-6">
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
          <p>{address[address.length - 1]}</p>
        </div>
      </div>
    </footer>
  );
}
