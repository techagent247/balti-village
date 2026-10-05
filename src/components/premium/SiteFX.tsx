import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { MessageCircle, Phone, Send, ShoppingBag, X } from "lucide-react";

export type BotInfo = {
  name: string;
  phone: string;
  address: string;
  hours: string;
  orderUrl?: string;
  bookUrl?: string;
  menuUrl?: string;
  delivery?: string;
  extra?: { q: RegExp; a: string }[];
};

/** Scroll progress bar + floating Order Now + optional FAQ chatbot. Drop once in __root. */
export function SiteFX({ info, accent = "#d4a24c", chat = true, lift = false, dark, onAccent }: { info: BotInfo; accent?: string; chat?: boolean; lift?: boolean; dark?: string; onAccent?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useScrollReveal();
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--fx-accent", accent);
    if (dark) root.setProperty("--fx-dark", dark);
    if (onAccent) root.setProperty("--fx-on", onAccent);
    // Mandala/jali-style tile in the brand accent.
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140' fill='none' stroke='${accent}' stroke-width='1.2'><circle cx='70' cy='70' r='22'/><circle cx='70' cy='70' r='34' stroke-dasharray='3 5'/><path d='M70 36l8 26 26 8-26 8-8 26-8-26-26-8 26-8z'/><path d='M0 0l20 20M140 0l-20 20M0 140l20-20M140 140l-20-20'/><circle cx='0' cy='0' r='10'/><circle cx='140' cy='0' r='10'/><circle cx='0' cy='140' r='10'/><circle cx='140' cy='140' r='10'/></svg>`;
    root.setProperty("--fx-pattern", `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
  }, [accent, dark, onAccent]);
  const order = info.orderUrl ?? `tel:${info.phone.replace(/\s/g, "")}`;
  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left" style={{ scaleX, background: accent }} />
      <motion.a
        href={order}
        target={order.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed ${lift ? "bottom-20 lg:bottom-6" : "bottom-6"} left-6 z-50 inline-flex items-center gap-2 rounded-full px-6 py-4 text-sm font-bold uppercase tracking-wider text-[var(--fx-on,#000)] shadow-[0_15px_40px_-10px_rgba(0,0,0,.7)]`}
        style={{ background: accent }}
      >
        <ShoppingBag className="relative size-4" />
        <span className="relative">Order now</span>
      </motion.a>
      {chat && <MiniChat info={info} accent={accent} lift={lift} />}
    </>
  );
}

type Msg = { from: "bot" | "me"; text: string };

function answer(text: string, i: BotInfo): string {
  const t = text.toLowerCase();
  for (const e of i.extra ?? []) if (e.q.test(t)) return e.a;
  if (/(hour|open|close|time|today)/.test(t)) return `Our opening hours: ${i.hours}`;
  if (/(phone|call|number|contact)/.test(t)) return `Call us on ${i.phone} — we'd love to hear from you.`;
  if (/(where|address|locat|direction|park|find)/.test(t)) return `You'll find us at ${i.address}.`;
  if (/(deliver|collect|takeaway)/.test(t)) return i.delivery ?? `For delivery or collection, order online or call ${i.phone}.`;
  if (/(order|buy|food now)/.test(t)) return i.orderUrl ? `Tap "Order now" (bottom left) or use: ${i.orderUrl}` : `Call ${i.phone} to place your order.`;
  if (/(book|table|reserv)/.test(t)) return i.bookUrl ? `You can book a table here: ${i.bookUrl} — or call ${i.phone}.` : `To book a table, call ${i.phone}.`;
  if (/(menu|dish|eat|veg|price|spicy|halal|allerg)/.test(t)) return `Have a look at our menu${i.menuUrl ? ` (${i.menuUrl})` : ""}. For allergies or dietary needs, please call ${i.phone} so the kitchen can advise.`;
  if (/(hi|hello|hey|namaste)/.test(t)) return `Hello! 👋 How can I help — opening hours, menu, ordering or booking?`;
  return `I'm not sure about that one — the team can help on ${i.phone}.`;
}

function MiniChat({ info, accent, lift }: { info: BotInfo; accent: string; lift: boolean }) {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: `Welcome to ${info.name}! Ask me about our hours, menu, delivery or booking.` }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "me", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: answer(text, info) }]);
    }, 700);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.8, type: "spring" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`fixed ${lift ? "bottom-20 lg:bottom-6" : "bottom-6"} right-6 z-50 grid size-14 place-items-center rounded-full text-[var(--fx-on,#000)] shadow-[0_15px_40px_-10px_rgba(0,0,0,.7)]`}
        style={{ background: accent }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "c"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
            {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className={`fixed ${lift ? "bottom-36 lg:bottom-24" : "bottom-24"} right-4 z-50 flex h-[min(520px,70vh)] w-[min(370px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#141210] text-white shadow-2xl`}
          >
            <div className="flex items-center gap-3 px-5 py-4" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}aa)` }}>
              <div className="grid size-10 place-items-center rounded-full bg-black/20 text-[var(--fx-on,#000)]"><MessageCircle className="size-5" /></div>
              <div className="text-[var(--fx-on,#000)]">
                <p className="font-bold leading-tight">{info.name}</p>
                <p className="flex items-center gap-1.5 text-xs opacity-80"><span className="size-2 rounded-full bg-green-700" />Online now</p>
              </div>
              <a href={`tel:${info.phone.replace(/\s/g, "")}`} className="ml-auto rounded-full bg-black/15 p-2 text-[var(--fx-on,#000)]" aria-label="Call"><Phone className="size-4" /></a>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {msgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 ${m.from === "me" ? "ml-auto rounded-br-sm text-[var(--fx-on,#000)]" : "rounded-bl-sm bg-white/10"}`} style={m.from === "me" ? { background: accent } : {}}>
                  {m.text}
                </motion.div>
              ))}
              {typing && (
                <div className="flex w-16 gap-1 rounded-2xl bg-white/10 px-4 py-3">
                  {[0, 1, 2].map((d) => <motion.span key={d} className="size-2 rounded-full bg-white/60" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />)}
                </div>
              )}
              <div ref={end} />
            </div>
            <div className="flex gap-2 overflow-x-auto px-4 pb-2">
              {["Opening hours", "Order food", "Book a table", "Where are you?"].map((q) => (
                <button key={q} onClick={() => send(q)} className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10">{q}</button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-white/10 p-3">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message…" className="flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm outline-none placeholder:text-white/40" />
              <button type="submit" aria-label="Send" className="grid size-10 place-items-center rounded-full text-[var(--fx-on,#000)]" style={{ background: accent }}><Send className="size-4" /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const REVEAL_CSS = `
.fx-h{opacity:0;transform:translateY(46px) skewY(3deg);filter:blur(12px);letter-spacing:.25em;transition:opacity 1s cubic-bezier(.22,1,.36,1),transform 1.1s cubic-bezier(.22,1,.36,1),filter 1.1s,letter-spacing 1.4s cubic-bezier(.22,1,.36,1)}
.fx-h.fx-in{opacity:1;transform:none;filter:none;letter-spacing:inherit}
.fx-h.fx-in::after{content:"";display:block;height:2px;width:0;margin-top:.35em;background:linear-gradient(90deg,currentColor,transparent);opacity:.5;animation:fxline 1.4s .4s cubic-bezier(.22,1,.36,1) forwards}
.text-center .fx-h.fx-in::after,.fx-h.text-center.fx-in::after{margin-inline:auto;background:linear-gradient(90deg,transparent,currentColor,transparent)}
@keyframes fxline{to{width:96px}}
.fx-img{opacity:0;clip-path:inset(18% 18% 18% 18% round 32px);filter:saturate(0) brightness(.6) blur(8px);transition:opacity 1.1s,clip-path 1.5s cubic-bezier(.22,1,.36,1),filter 1.6s}
.fx-img.fx-in{opacity:1;clip-path:inset(0 0 0 0 round 0);filter:none;animation:fxdrift 16s ease-in-out 1.2s infinite alternate}
@keyframes fxdrift{0%{transform:scale(1) translate(0,0)}50%{transform:scale(1.08) translate(-1.5%,-1%)}100%{transform:scale(1.12) translate(1.5%,1%)}}
.fx-t{opacity:0;transform:translateY(34px);filter:blur(6px);transition:opacity 1s cubic-bezier(.22,1,.36,1),transform 1s cubic-bezier(.22,1,.36,1),filter 1s}
.fx-t.fx-in{opacity:1;transform:none;filter:none}
.fx-s{opacity:.5;transition:opacity 1.1s cubic-bezier(.22,1,.36,1) .25s}
.fx-s.fx-in{opacity:1}
.fx-s::after{content:"";position:absolute;inset:0;z-index:30;pointer-events:none;background:linear-gradient(180deg,var(--fx-accent,#d4a24c) 0%,var(--fx-dark,#0d0b09) 70%);transform-origin:bottom;transform:scaleY(1);transition:transform 1.2s cubic-bezier(.77,0,.18,1) .1s}
.fx-s.fx-in::after{transform:scaleY(0)}
.fx-cur,.fx-dot{position:fixed;left:0;top:0;pointer-events:none;z-index:9999;border-radius:50%;mix-blend-mode:difference;will-change:transform}
.fx-cur{width:44px;height:44px;margin:-22px 0 0 -22px;background:#fff;transition:width .3s,height .3s,margin .3s}
.fx-cur.fx-big{width:96px;height:96px;margin:-48px 0 0 -48px}
.fx-cur-l{position:absolute;inset:0;display:grid;place-items:center;font:700 11px/1 system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#000;opacity:0;transition:opacity .2s}
.fx-big .fx-cur-l{opacity:1}
.fx-dot{width:6px;height:6px;margin:-3px 0 0 -3px;background:#fff}
@media (hover:none){.fx-cur,.fx-dot{display:none}}
.fx-pat{position:relative;isolation:isolate}
.fx-pat::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:var(--fx-pattern);background-size:140px 140px;opacity:.07;animation:fxpat 80s linear infinite;-webkit-mask-image:linear-gradient(180deg,transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(180deg,transparent,#000 15%,#000 85%,transparent)}
@keyframes fxpat{to{background-position:560px 280px}}
.fx-card{transition:transform .45s cubic-bezier(.22,1,.36,1),border-color .3s,background-color .3s,box-shadow .45s;cursor:pointer}
.fx-card:hover{transform:translateY(-8px);border-color:var(--fx-accent)!important;background-color:color-mix(in srgb,var(--fx-accent) 14%,transparent)!important;box-shadow:0 0 0 1px var(--fx-accent),0 28px 60px -22px color-mix(in srgb,var(--fx-accent) 60%,transparent)}
.fx-card:hover :is(h2,h3,h4){color:var(--fx-accent)!important;transition:color .3s}
.fx-card:hover svg{color:var(--fx-accent);transform:scale(1.15) rotate(-6deg);transition:transform .4s}
.fx-stack{position:sticky;transform-origin:50% 0;will-change:transform,filter;overflow:clip}
.fx-stack+.fx-stack,.fx-stack~.fx-stack{border-top-left-radius:44px;border-top-right-radius:44px;border-top:3px solid var(--fx-accent);box-shadow:0 -35px 90px -25px rgba(0,0,0,.75)}
.fx-w{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.08em;margin-bottom:-.08em}
.fx-w>i{display:inline-block;font-style:inherit;transform:translateY(105%) rotate(5deg);opacity:0;filter:blur(6px);transition:transform .9s cubic-bezier(.22,1,.36,1),opacity .9s,filter .9s;transition-delay:calc(var(--d,0)*55ms)}
.fx-split.fx-in .fx-w>i{transform:none;opacity:1;filter:none}
.fx-split.fx-h,.fx-split.fx-t{opacity:1;transform:none;filter:none;letter-spacing:inherit}
h1:hover .fx-w>i,h2:hover .fx-w>i{transition-delay:0ms}
@media (prefers-reduced-motion:reduce){.fx-w>i{transform:none!important;opacity:1!important;filter:none!important}.fx-stack{position:relative!important;transform:none!important;filter:none!important}.fx-s::after{display:none}.fx-pat::before{animation:none}.fx-t,.fx-s,.fx-h,.fx-img{opacity:1!important;clip-path:none!important;filter:none!important;transform:none!important;animation:none!important;transition:none!important}.fx-glow{display:none}}
`;

/** True when an ancestor is animated by Motion (inline transform/opacity) — but stacked sections don't count. */
function motionOwnedEl(el: Element) {
  for (let n: Element | null = el; n && n !== document.body; n = n.parentElement) {
    if (n.matches("header, .fixed, [data-fx-skip]")) return true;
    const st = n.getAttribute("style") ?? "";
    if (/opacity|transform/.test(st) && !n.classList.contains("fx-stack")) return true;
  }
  return false;
}

/** Wrap each word of a single-text-node element in masked spans so it can animate word by word. */
function splitWords(el: HTMLElement) {
  const only = el.childNodes.length === 1 && el.firstChild?.nodeType === Node.TEXT_NODE;
  const text = el.textContent?.trim() ?? "";
  if (!only || !text || text.length > 160) return false;
  el.setAttribute("aria-label", text);
  el.textContent = "";
  text.split(/\s+/).forEach((w, i, a) => {
    const outer = document.createElement("span");
    outer.className = "fx-w";
    outer.setAttribute("aria-hidden", "true");
    const inner = document.createElement("i");
    inner.style.setProperty("--d", String(i));
    inner.textContent = w;
    outer.appendChild(inner);
    el.appendChild(outer);
    if (i < a.length - 1) el.appendChild(document.createTextNode(" "));
  });
  el.classList.add("fx-split");
  return true;
}

/** Animates every section heading and content image on scroll, site-wide, without touching each page. */
function useScrollReveal() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = REVEAL_CSS;
    document.head.appendChild(style);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("fx-in");
        io.unobserve(e.target);
      }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    const scan = () => {
      document.querySelectorAll<HTMLElement>("main h1, main h2, main h3, main h4, section h1, section h2, section h3, section h4").forEach((el) => {
        if (el.dataset["fx"] || el.querySelector("[aria-label], .fx-w") || el.closest("[role=dialog]") || motionOwnedEl(el)) return;
        el.dataset["fx"] = "1";
        if (!splitWords(el)) el.classList.add("fx-h");
        else el.classList.add("fx-h");
        io.observe(el);
      });
      document.querySelectorAll<HTMLImageElement>("main img, section img").forEach((el) => {
        if (el.dataset["fx"] || motionOwnedEl(el) || el.getBoundingClientRect().width < 120) return;
        el.dataset["fx"] = "1";
        el.classList.add("fx-img");
        io.observe(el);
      });
      const motionOwned = motionOwnedEl;
      document.querySelectorAll<HTMLElement>("main p, main li, main blockquote, section p, section li, main a[class*='rounded'], main .card, footer p").forEach((el) => {
        if (el.dataset["fx"] || motionOwned(el)) return;
        el.dataset["fx"] = "1";
        if (el.tagName === "P" && splitWords(el)) { el.classList.add("fx-t"); io.observe(el); return; }
        const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.transitionDelay = `${(i % 5) * 90}ms`;
        el.classList.add("fx-t");
        io.observe(el);
      });
      document.querySelectorAll<HTMLElement>("main [class*='rounded'], main article, main li[class*='border'], footer [class*='rounded-3xl']").forEach((el) => {
        if (el.dataset["fxCard"]) return;
        const c = typeof el.className === "string" ? el.className : "";
        const boxy = /\bborder\b|border-|bg-card|bg-white|bg-muted|bg-paper|bg-cream|shadow/.test(c) || el.tagName === "ARTICLE";
        if (!boxy || /rounded-full/.test(c) || el.closest(".fixed, header, [data-fx-skip]") || el.querySelector("video")) return;
        const r = el.getBoundingClientRect();
        if (r.width < 140 || r.height < 90 || r.width > window.innerWidth * 0.9) return;
        el.dataset["fxCard"] = "1";
        el.classList.add("fx-card");
      });
      document.querySelectorAll<HTMLElement>("main > section, main > div > section").forEach((el, i) => {
        if (i === 0 || el.dataset["fx"] || motionOwned(el) || el.querySelector("video")) return;
        el.dataset["fx"] = "1";
        el.classList.add("fx-s", "fx-pat");
        io.observe(el);
      });
    };
    // Wait for lazy routes to hydrate before touching their DOM, or React reports mismatches and discards our changes.
    const startTimer = window.setTimeout(() => { scan(); mo.observe(document.body, { childList: true, subtree: true }); }, 1200);
    // Stacking sections: each pins when its bottom reaches the viewport bottom; the next slides over it.
    let stack: HTMLElement[] = [];
    const layout = () => {
      stack = Array.from(document.querySelectorAll<HTMLElement>("main > section, main > div > section, main > div:not([class]) > section")).filter((el, i, a) => a.indexOf(el) === i && el.offsetHeight > 200 && !el.closest(".fixed"));
      const bodyBg = getComputedStyle(document.body).backgroundColor;
      const pageBg = bodyBg && !bodyBg.startsWith("rgba(0, 0, 0, 0)") ? bodyBg : getComputedStyle(document.documentElement).backgroundColor || "#000";
      stack.forEach((el, i) => {
        el.classList.add("fx-stack");
        el.style.zIndex = String(i + 1);
        el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`;
        // The last section scrolls normally so the footer and anything after it is never covered.
        el.style.position = i === stack.length - 1 ? "relative" : "";
        const bg = getComputedStyle(el).backgroundColor;
        if (!bg || bg.startsWith("rgba(0, 0, 0, 0)") || bg === "transparent") el.style.backgroundColor = pageBg;
      });
    };
    let ticking = false;
    const onStackScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const vh = window.innerHeight;
        stack.forEach((el, i) => {
          const next = stack[i + 1];
          if (!next) { el.style.transform = ""; el.style.filter = ""; return; }
          const overlap = Math.min(1, Math.max(0, (vh - next.getBoundingClientRect().top) / vh));
          el.style.transform = overlap ? `scale(${1 - overlap * 0.08})` : "";
          el.style.filter = overlap ? `brightness(${1 - overlap * 0.55})` : "";
        });
      });
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ro = new ResizeObserver(() => layout());
    if (!reduce) {
      window.setTimeout(() => { layout(); stack.forEach((el) => ro.observe(el)); onStackScroll(); }, 1400);
      window.addEventListener("scroll", onStackScroll, { passive: true });
      window.addEventListener("resize", layout);
    }
    // Inverse-colour cursor: a trailing disc with mix-blend-difference that grows over links and buttons.
    const glow = document.createElement("div");
    glow.className = "fx-cur";
    const label = document.createElement("span");
    label.className = "fx-cur-l";
    glow.appendChild(label);
    const dot = document.createElement("div");
    dot.className = "fx-dot";
    document.body.append(glow, dot);
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = `translate(${tx}px, ${ty}px)`;
      const t = (e.target as Element | null)?.closest?.("[data-cursor], a, button, img, video") as HTMLElement | null;
      glow.classList.toggle("fx-big", !!t);
      label.textContent = t ? t.dataset["cursor"] ?? (t.tagName === "IMG" ? "View" : t.tagName === "VIDEO" ? "Play" : "") : "";
    };
    const tick = () => { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; glow.style.transform = `translate(${cx}px, ${cy}px)`; raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move, { passive: true });
    // Fallback for environments where IntersectionObserver is throttled: reveal anything already on screen.
    const sweep = () => document.querySelectorAll(".fx-h:not(.fx-in), .fx-t:not(.fx-in), .fx-img:not(.fx-in), .fx-s:not(.fx-in)").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add("fx-in");
    });
    const sweepTimer = window.setInterval(sweep, 700);
    window.addEventListener("scroll", sweep, { passive: true });
    const mo = new MutationObserver(scan);
    return () => { window.clearTimeout(startTimer); io.disconnect(); mo.disconnect(); style.remove(); window.clearInterval(sweepTimer); window.removeEventListener("scroll", sweep); window.removeEventListener("pointermove", move); glow.remove(); dot.remove(); cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener("scroll", onStackScroll); window.removeEventListener("resize", layout); };
  }, []);
}
