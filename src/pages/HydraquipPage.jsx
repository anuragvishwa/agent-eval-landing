import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowUpRight, Boxes, Check, ClipboardCheck, FileInput, FileSpreadsheet, FileText, Inbox, Linkedin, Mail,
  MessageSquareQuote, Minus, Pause, Play, Plus, ShieldCheck, ShoppingCart, Truck, Volume2, X,
} from 'lucide-react';
import { Eyebrow, Heading, Note, Primary, Secondary, Section, Title, ease, rise } from '../lumni/ui';
import { DEMO_URL, LINKEDIN_URL } from '../lib/links';

// A private, personalised pitch page for Hydraquip. It is not linked from the
// site and is served with noindex (scripts/private-pages.mjs); share the URL directly.
export const HYDRAQUIP_PATH = '/for/hydraquip';
const ASSETS = HYDRAQUIP_PATH;
const FILM = `${ASSETS}/film.mp4`;
const POSTER = `${ASSETS}/poster.webp`;
const DEMO = `${ASSETS}/demo.html`;

// Chapter starts, in seconds, taken from the film's narration timing.
const CHAPTERS = [
  { t: 0, label: 'The problem' },
  { t: 29.3, label: 'Meet Lumni' },
  { t: 35.9, label: 'Catch' },
  { t: 48.5, label: 'Recover' },
  { t: 56.5, label: 'Buy' },
  { t: 67.3, label: 'Enter' },
  { t: 76.5, label: 'Quote' },
  { t: 86, label: 'Prove' },
  { t: 99.6, label: 'The pilot' },
];
const FILM_LENGTH = 108.4;

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const PlayerContext = createContext({ seek: () => {} });

export function HydraquipPage() {
  const player = usePlayer();

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Lumni for Hydraquip';
    let robots = document.querySelector('meta[name="robots"]');
    const added = !robots;
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    const prevRobots = robots.content;
    robots.content = 'noindex, nofollow';
    return () => {
      document.title = prevTitle;
      if (added) robots.remove();
      else robots.content = prevRobots;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <PlayerContext.Provider value={player}>
        <div
          className="min-h-screen bg-[#f2f2f5] text-lm-ink font-display antialiased selection:bg-lm-soft"
          style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(13,14,20,.045) 0 1px, transparent 1px 9px)' }}
        >
          <Nav />
          <main className="overflow-x-clip">
            <Hero />
            <WhatYouSaw />
            <AroundYourErp />
            <TryDemo />
            <Pilot />
            <Faq />
            <End />
          </main>
          <Footer />
        </div>
      </PlayerContext.Provider>
    </MotionConfig>
  );
}

/* ---------- player state ---------- */

function usePlayer() {
  const video = useRef(null);
  const frame = useRef(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return undefined;
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    const tick = () => setTime(v.currentTime);
    v.addEventListener('play', on);
    v.addEventListener('pause', off);
    v.addEventListener('ended', off);
    v.addEventListener('timeupdate', tick);
    return () => {
      v.removeEventListener('play', on);
      v.removeEventListener('pause', off);
      v.removeEventListener('ended', off);
      v.removeEventListener('timeupdate', tick);
    };
  }, []);

  useEffect(() => {
    if (!frame.current) return undefined;
    const io = new IntersectionObserver(([e]) => {
      const visible = e.intersectionRatio > 0.35;
      setInView(visible);
      if (visible) setDismissed(false);
    }, { threshold: [0, 0.35, 1] });
    io.observe(frame.current);
    return () => io.disconnect();
  }, []);

  // Keep the film playing in a corner while the reader scrolls on.
  const docked = playing && !inView && !dismissed;

  const play = () => {
    setStarted(true);
    video.current?.play().catch(() => {});
  };
  const seek = (t, { scroll = true } = {}) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = t;
    setTime(t);
    play();
    if (scroll && !docked) frame.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const undock = () => {
    setDismissed(true);
    video.current?.pause();
  };
  return { video, frame, started, playing, time, docked, play, seek, undock };
}

/* ---------- nav ---------- */

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2" aria-label="Lumni home">
      <span className="relative w-[26px] h-[18px]" aria-hidden>
        <span className="absolute left-0 top-0 w-[18px] h-[18px] rounded-full border-[2.5px] border-lm-ink" />
        <span className="absolute right-0 top-0 w-[18px] h-[18px] rounded-full border-[2.5px] border-lm-accent" />
      </span>
      <span className="text-[17px] font-semibold tracking-tight">Lumni</span>
    </a>
  );
}

function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-[#fbfbfd]/85 backdrop-blur-md">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-lm-ink3" aria-hidden>×</span>
          <img src={`${ASSETS}/hydraquip.png`} alt="Hydraquip" className="h-[22px] w-auto" />
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:inline-flex items-center gap-2 font-mono text-[12px] text-lm-ink3">
            <span className="w-1.5 h-1.5 rounded-full bg-lm-accent" /> prepared for the Hydraquip team
          </span>
          <Primary className="!py-1.5 !px-3 !text-[14px]">Book 15 minutes</Primary>
        </div>
      </div>
      <div className="max-w-[1320px] mx-auto h-px bg-lm-line" />
    </nav>
  );
}

/* ---------- hero + film ---------- */

function Hero() {
  const intro = (d) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease } });
  return (
    <section className="relative pt-16">
      <div className="relative mx-auto max-w-[1320px] bg-[#fbfbfd] sm:border-x border-dashed border-lm-line2 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(30deg, transparent 0 43px, rgba(91,75,245,.07) 43px 44px), repeating-linear-gradient(150deg, transparent 0 43px, rgba(91,75,245,.07) 43px 44px)',
            maskImage: 'radial-gradient(70% 55% at 50% 70%, #000 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(70% 55% at 50% 70%, #000 30%, transparent 75%)',
          }}
        />
        <div className="relative px-5 sm:px-10 pt-10 sm:pt-14 pb-16 sm:pb-20 text-center">
          <motion.div {...intro(0)} className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-lm-line bg-white pl-1 pr-3 py-1 text-[13.5px] text-lm-ink2 shadow-[0_1px_2px_rgba(0,0,0,.04)]">
              <span className="inline-flex items-center gap-1 rounded-full bg-lm-accent px-2 py-0.5 text-[11.5px] font-medium text-white">
                <Play className="w-3 h-3" aria-hidden /> {fmt(FILM_LENGTH)}
              </span>
              A short film made for Hydraquip<span className="hidden sm:inline">, Houston TX</span>
            </span>
          </motion.div>
          <h1 className="mt-5 mx-auto max-w-[980px] text-[38px] sm:text-[56px] lg:text-[64px] font-medium tracking-[-0.05em] leading-[1.02]">
            The manual work around your ERP,{' '}
            <span className="relative inline-block text-lm-accent">
              handled
              <svg aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute left-0 -bottom-1 sm:-bottom-2 w-full h-[10px]">
                <motion.path d="M2 8 C 70 2, 150 2, 298 7" fill="none" stroke="#5b4bf5" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease, delay: 0.6 }} />
              </svg>
            </span>
            .
          </h1>
          <motion.p {...intro(0.15)} className="mt-6 mx-auto max-w-[640px] text-[17px] sm:text-[18px] text-lm-ink2 leading-relaxed">
            Supplier acknowledgments, emailed customer POs, quote revisions, branch transfers. Lumni&rsquo;s agents prepare the work, your team approves it, and nothing in your ERP changes.
          </motion.p>
          <motion.div {...intro(0.3)} className="relative mt-12 mx-auto max-w-[1120px]">
            <Note arrow="down-left" className="hidden lg:block absolute -right-2 -top-16 text-left" delay={1}>
              sound on, it&rsquo;s {fmt(FILM_LENGTH)}
            </Note>
            <Player />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Player() {
  const { video, frame, started, playing, time, docked, play, seek, undock } = useContext(PlayerContext);
  const active = CHAPTERS.reduce((a, c, i) => (time >= c.t ? i : a), 0);
  return (
    <div>
      <div ref={frame} className="relative aspect-video rounded-[18px] bg-[#e9e9ef]">
        <div
          className={
            docked
              ? 'fixed z-[90] bottom-4 right-4 w-[min(400px,calc(100vw-2rem))] aspect-video rounded-xl overflow-hidden bg-black shadow-[0_30px_80px_rgba(13,14,20,.45)] ring-1 ring-black/10'
              : 'absolute inset-0 rounded-[18px] overflow-hidden bg-black ring-1 ring-lm-line2 shadow-[0_1px_0_rgba(255,255,255,.8)_inset,0_40px_100px_-30px_rgba(40,30,120,.45),0_12px_30px_-12px_rgba(13,14,20,.25)]'
          }
        >
          <video
            ref={video}
            src={FILM}
            poster={POSTER}
            preload="metadata"
            playsInline
            controls={started}
            className="w-full h-full object-cover bg-[#f4f4f6]"
          />
          {docked && (
            <button type="button" onClick={undock} aria-label="Close mini player" className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white grid place-items-center">
              <X className="w-4 h-4" />
            </button>
          )}
          <AnimatePresence>
            {!started && (
              <motion.button
                type="button"
                onClick={play}
                aria-label="Play the film"
                className="group absolute inset-0 flex items-end justify-center pb-3 sm:pb-[6%] bg-gradient-to-t from-[#5b4bf5]/10 via-transparent to-transparent"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <span className="relative inline-flex items-center gap-3 rounded-full bg-lm-accent pl-1.5 sm:pl-2 pr-4 sm:pr-6 py-1.5 sm:py-2 text-white shadow-[0_20px_50px_-10px_rgba(91,75,245,.8)] transition-transform duration-300 group-hover:scale-[1.04]">
                  <span className="absolute inset-0 rounded-full bg-lm-accent/40 animate-ping [animation-duration:2.4s]" />
                  <span className="relative w-7 h-7 sm:w-11 sm:h-11 rounded-full bg-white text-lm-accent grid place-items-center">
                    <Play className="w-4 h-4 sm:w-5 sm:h-5 translate-x-px" fill="currentColor" />
                  </span>
                  <span className="relative text-[14px] sm:text-[17px] font-medium">Play the film</span>
                  <span className="relative hidden sm:inline-flex items-center gap-1.5 text-[14px] text-white/75"><Volume2 className="w-4 h-4" /> {fmt(FILM_LENGTH)}</span>
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* chapter rail: click to jump, fills as the film plays */}
      <div className="mt-5 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-1.5 text-left">
        {CHAPTERS.map((c, i) => {
          const end = CHAPTERS[i + 1]?.t ?? FILM_LENGTH;
          const fill = started ? Math.min(1, Math.max(0, (time - c.t) / (end - c.t))) : 0;
          const on = started && i === active;
          return (
            <button
              key={c.label}
              type="button"
              onClick={() => seek(c.t)}
              className={`group relative overflow-hidden rounded-[10px] border px-2.5 py-2 transition-colors ${on ? 'border-lm-accentline bg-lm-soft' : 'border-lm-line bg-white hover:border-lm-ink3'}`}
            >
              <span className="absolute left-0 bottom-0 h-[2px] bg-lm-accent" style={{ width: `${fill * 100}%` }} />
              <span className="block font-mono text-[11px] text-lm-ink3">{fmt(c.t)}</span>
              <span className={`block text-[13.5px] font-medium truncate ${on ? 'text-lm-accent' : 'text-lm-ink'}`}>{c.label}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[12px] text-lm-ink3">
        <span className="inline-flex items-center gap-1.5">{playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />} {started ? `${fmt(time)} / ${fmt(FILM_LENGTH)}` : 'click a chapter to jump in'}</span>
        <span>illustrative sample data · no access to your systems</span>
      </div>
    </div>
  );
}

/* ---------- what you saw ---------- */

const MOMENTS = [
  {
    chapter: 2,
    icon: Mail,
    title: 'Supplier changes, caught in seconds',
    body: 'Every acknowledgment is matched to its PO. Date slips and price changes are flagged before they reach a customer.',
    example: 'PO-48216 · Dec 8 → Dec 18 · $120 → $126',
  },
  {
    chapter: 3,
    icon: Truck,
    title: 'Stock found before the customer calls',
    body: 'See which orders a delay puts at risk and where stock sits across branches. Lumni drafts the transfer.',
    example: '30 × HQ-HOSE-08 · Dallas → Houston',
  },
  {
    chapter: 4,
    icon: ShoppingCart,
    title: 'Replenishment, drafted every morning',
    body: 'Recommendations from demand, lead times and on-hand stock, grouped by supplier and kept inside your approval limits.',
    example: '$9,600 PO · above $5,000 → routed to a buyer',
  },
  {
    chapter: 5,
    icon: FileInput,
    title: 'Customer POs become sales orders',
    body: 'Emailed PDFs are read, matched to your part numbers and price list, and checked against branch stock.',
    example: 'PO DEMO-117 · 4 of 4 lines matched',
  },
  {
    chapter: 6,
    icon: MessageSquareQuote,
    title: 'Quote revisions, priced and checked',
    body: 'Volume pricing, margin and availability are checked before a reply is drafted for your rep to send.',
    example: '20 × PVG 32 · 22% margin · shortfall stated',
  },
  {
    chapter: 7,
    icon: ShieldCheck,
    title: 'Approved by people, verified by Lumni',
    body: 'Nothing that matters happens without a click from your team, and every action leaves a receipt.',
    example: 'Transfer approved 09:14 · receipt confirmed 09:15',
  },
];

function WhatYouSaw() {
  const { seek } = useContext(PlayerContext);
  return (
    <Section id="moments">
      <Heading
        kicker="What the film shows"
        title={<>Six jobs your team does by hand today.</>}
        lead="Each one runs on top of the systems Hydraquip already uses. Jump to any moment in the film."
      />
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-lm-line rounded-2xl overflow-hidden border border-lm-line">
        {MOMENTS.map((m, i) => {
          const Icon = m.icon;
          const c = CHAPTERS[m.chapter];
          return (
            <motion.div key={m.title} {...rise(i % 3)} className="group relative bg-white p-6 sm:p-7 flex flex-col">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-[10px] bg-lm-soft text-lm-accent grid place-items-center">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-lm-ink3">{c.label}</span>
              </div>
              <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] leading-snug">{m.title}</h3>
              <p className="mt-2 text-[15px] text-lm-ink2 leading-relaxed flex-1">{m.body}</p>
              <div className="mt-5 rounded-lg bg-lm-wash px-3 py-2 font-mono text-[12px] text-lm-ink2">{m.example}</div>
              <button
                type="button"
                onClick={() => seek(c.t)}
                className="mt-4 self-start inline-flex items-center gap-1.5 text-[14px] font-medium text-lm-accent hover:gap-2 transition-all"
              >
                <Play className="w-3.5 h-3.5" fill="currentColor" /> Watch at {fmt(c.t)}
              </button>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------- around the ERP ---------- */

const INPUTS = [
  { icon: Inbox, label: 'Purchasing & sales inboxes' },
  { icon: FileText, label: 'PDF purchase orders' },
  { icon: FileSpreadsheet, label: 'Supplier price lists' },
  { icon: Boxes, label: 'Branch inventory exports' },
];
const DECISIONS = ['Approve', 'Edit', 'Hold'];

function AroundYourErp() {
  return (
    <Section id="erp">
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-center">
        <motion.div {...rise()}>
          <Eyebrow className="mb-5">Your ERP stays</Eyebrow>
          <Title>Built around your ERP, not instead of it.</Title>
          <p className="mt-5 text-[17px] text-lm-ink2 leading-relaxed max-w-md">
            Lumni works where the work arrives: email, PDFs and spreadsheets. It prepares drafts for your team. The ERP stays your system of record, and nothing is written to it without a person&rsquo;s approval.
          </p>
          <ul className="mt-7 space-y-3">
            {['No ERP migration or re-training', 'Read-only to start, write access only when you turn it on', 'Every action logged with who approved it'].map((x) => (
              <li key={x} className="flex items-start gap-3 text-[15.5px]">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-lm-allowbg text-lm-allow grid place-items-center shrink-0"><Check className="w-3.5 h-3.5" /></span>
                {x}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...rise(1)} className="relative rounded-2xl border border-lm-line bg-white p-5 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,.03)]">
          <div className="grid sm:grid-cols-[1fr_auto_1fr] gap-5 sm:gap-6 items-center">
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-lm-ink3 mb-1">Where work arrives</div>
              {INPUTS.map(({ icon: Icon, label }, i) => (
                <motion.div key={label} {...rise(i)} className="flex items-center gap-3 rounded-[10px] border border-lm-line bg-[#fbfbfd] px-3 py-2.5 text-[14px]">
                  <Icon className="w-4 h-4 text-lm-ink2" /> {label}
                </motion.div>
              ))}
            </div>
            <div className="flex sm:flex-col items-center justify-center gap-3">
              <Flow />
              <div className="rounded-2xl bg-lm-ink text-white px-5 py-4 text-center shadow-[0_20px_40px_-15px_rgba(13,14,20,.5)]">
                <div className="flex justify-center"><span className="relative w-[26px] h-[18px]" aria-hidden><span className="absolute left-0 top-0 w-[18px] h-[18px] rounded-full border-[2.5px] border-white" /><span className="absolute right-0 top-0 w-[18px] h-[18px] rounded-full border-[2.5px] border-lm-pop" /></span></div>
                <div className="mt-2 text-[15px] font-semibold">Lumni prepares</div>
                <div className="text-[12px] text-white/60">drafts, checks, flags</div>
              </div>
              <Flow />
            </div>
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-lm-ink3 mb-1">Your team decides</div>
              {DECISIONS.map((d, i) => (
                <motion.div key={d} {...rise(i)} className={`flex items-center justify-between rounded-[10px] border px-3 py-2.5 text-[14px] font-medium ${i === 0 ? 'border-lm-accentline bg-lm-soft text-lm-accent' : 'border-lm-line bg-[#fbfbfd]'}`}>
                  {d}
                  {i === 0 && <ClipboardCheck className="w-4 h-4" />}
                </motion.div>
              ))}
              <div className="flex items-center gap-2 rounded-[10px] bg-lm-allowbg px-3 py-2.5 text-[14px] font-medium text-lm-allow">
                <ShieldCheck className="w-4 h-4" /> Lumni verifies it happened
              </div>
            </div>
          </div>
          <Note arrow="down" className="hidden xl:block absolute -top-14 right-10" delay={0.6}>your ERP: untouched</Note>
        </motion.div>
      </div>
    </Section>
  );
}

function Flow() {
  return (
    <div className="relative w-10 h-px sm:w-px sm:h-10 bg-lm-line2 overflow-hidden">
      <motion.span
        className="absolute w-2 h-2 rounded-full bg-lm-accent -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

/* ---------- interactive demo ---------- */

function TryDemo() {
  return (
    <Section id="demo">
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-center">
        <motion.div {...rise()}>
          <Eyebrow className="mb-5">Try it yourself</Eyebrow>
          <Title>Click through the Hydraquip workspace.</Title>
          <p className="mt-5 text-[17px] text-lm-ink2 leading-relaxed max-w-md">
            The screens from the film, live in your browser. Open the supplier inbox, check branch stock, draft a PO or validate a customer order. It uses sample data only, and there&rsquo;s nothing to install.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Primary href={DEMO} target="_blank" rel="noopener noreferrer">Open the interactive demo</Primary>
          </div>
          <div className="mt-4 font-mono text-[12px] text-lm-ink3">tip: press “Play 60-sec demo” inside for a guided tour</div>
        </motion.div>
        <motion.a
          {...rise(1)}
          href={DEMO}
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-2xl border border-lm-line bg-white overflow-hidden shadow-[0_40px_90px_-40px_rgba(40,30,120,.45)]"
          whileHover={{ y: -4 }}
        >
          <div className="flex items-center gap-1.5 px-4 h-9 border-b border-lm-line bg-[#fbfbfd]">
            {['#ff6159', '#ffbd2e', '#28c941'].map((c) => <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />)}
            <span className="ml-3 font-mono text-[11.5px] text-lm-ink3">Hydraquip · Today</span>
            <ArrowUpRight className="ml-auto w-4 h-4 text-lm-ink3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <img src={`${ASSETS}/demo.webp`} alt="The Hydraquip workspace in Lumni, showing today's worklist and a supplier exception" loading="lazy" className="w-full h-auto" />
        </motion.a>
      </div>
    </Section>
  );
}

/* ---------- pilot ---------- */

const STEPS = [
  { when: 'Day 1', title: '30-minute kickoff', body: 'Pick one inbox, purchasing or inside sales, and share an inventory and open-PO export. A CSV is fine.' },
  { when: 'Week 1', title: 'Watch-only', body: 'Lumni reads and prepares in the background. Each day you get a summary of what it caught and what it would have drafted.' },
  { when: 'Week 2', title: 'Drafts, with approvals', body: 'Your team approves, edits or holds each draft. We track hours saved and exceptions caught, together.' },
];

function Pilot() {
  return (
    <Section id="pilot">
      <Heading kicker="The pilot" title="Two weeks. One inbox. Zero ERP changes." lead="A small, contained test on your own data, so you can judge it on real work rather than a demo." />
      <div className="mt-12 grid md:grid-cols-3 gap-4">
        {STEPS.map((s, i) => (
          <motion.div key={s.when} {...rise(i)} className="relative rounded-2xl border border-lm-line bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-lm-accent text-white grid place-items-center text-[14px] font-semibold">{i + 1}</span>
              <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-lm-ink3">{s.when}</span>
            </div>
            <h3 className="mt-4 text-[20px] font-medium tracking-[-0.02em]">{s.title}</h3>
            <p className="mt-2 text-[15px] text-lm-ink2 leading-relaxed">{s.body}</p>
          </motion.div>
        ))}
      </div>
      <motion.div {...rise(2)} className="mt-4 rounded-2xl border border-dashed border-lm-line2 bg-[#fbfbfd] p-6 grid sm:grid-cols-2 gap-6">
        <div>
          <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-lm-ink3 mb-3">What we need from you</div>
          <ul className="space-y-2 text-[15px]">
            {['Read access to one shared inbox', 'A daily inventory and open-PO export', 'One person to review drafts'].map((x) => (
              <li key={x} className="flex gap-2.5"><Check className="w-4 h-4 mt-0.5 text-lm-allow shrink-0" /> {x}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-lm-ink3 mb-3">What you keep</div>
          <ul className="space-y-2 text-[15px]">
            {['Every draft and its evidence', 'The full approval and audit trail', 'A written results summary for your team'].map((x) => (
              <li key={x} className="flex gap-2.5"><Check className="w-4 h-4 mt-0.5 text-lm-allow shrink-0" /> {x}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </Section>
  );
}

/* ---------- faq ---------- */

const FAQ = [
  ['Do we have to change or replace our ERP?', 'No. Lumni reads the email, PDFs and exports around your ERP and prepares drafts. Your ERP stays the system of record. During the pilot nothing is written to it automatically.'],
  ['What access does Lumni need?', 'To start, read access to one shared inbox and a daily inventory and open-PO export. Write access is optional, turned on per action, and every write needs a person’s approval.'],
  ['Who decides what happens?', 'Your team. Lumni flags, drafts and checks; buyers and inside sales approve, edit or hold. Approval limits, like the $5,000 PO limit in the film, follow your rules.'],
  ['Is the data in the film real?', 'No. Every SKU, price, order and customer shown is illustrative sample data built to resemble fluid power distribution. We have no access to Hydraquip systems.'],
  ['Where does our data live?', 'We’ll walk through hosting and data handling on the call, including a self-hosted option if you prefer to keep everything on your own infrastructure.'],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq">
      <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-10">
        <Heading kicker="Questions" title="Fair questions." />
        <div className="divide-y divide-lm-line border-y border-lm-line">
          {FAQ.map(([q, a], i) => (
            <div key={q}>
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-6 py-5 text-left text-[17px] font-medium">
                {q}
                {open === i ? <Minus className="w-4 h-4 shrink-0 text-lm-ink3" /> : <Plus className="w-4 h-4 shrink-0 text-lm-ink3" />}
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="overflow-hidden text-[15.5px] text-lm-ink2 leading-relaxed pr-10"
                  >
                    <span className="block pb-5">{a}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- end ---------- */

function End() {
  const { seek } = useContext(PlayerContext);
  return (
    <Section id="next">
      <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-10 lg:gap-0 items-center">
        <motion.div {...rise()} className="lg:pr-14">
          <h2 className="text-[40px] sm:text-[60px] font-medium tracking-[-0.05em] leading-[1.02]">
            Let&rsquo;s start with one inbox<br />at <span className="text-lm-accent">Hydraquip</span>.
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Primary>Book 15 minutes</Primary>
            <Secondary href="#top" icon={false} onClick={(e) => { e.preventDefault(); seek(0); }}>
              <Play className="w-4 h-4" /> Watch the film again
            </Secondary>
          </div>
        </motion.div>
        <motion.div {...rise(1)} className="lg:border-l border-lm-line lg:pl-12 py-2">
          <p className="text-[15px] text-lm-ink2 leading-relaxed">
            I made this for your team after studying how Hydraquip works across its branches. If one of these six jobs costs you the most hours, start there. That&rsquo;s the pilot.
          </p>
          <div className="mt-5 font-hand text-[30px] text-lm-ink leading-none -rotate-3 origin-left">Anurag</div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-lm-ink3">Founder, Lumni</div>
          <div className="mt-4 flex gap-3 text-lm-ink2">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[14px] hover:text-lm-ink"><Linkedin className="w-4 h-4" /> LinkedIn</a>
            <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[14px] hover:text-lm-ink"><ArrowUpRight className="w-4 h-4" /> Calendar</a>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="relative">
      <div className="relative mx-auto max-w-[1320px] bg-[#fbfbfd] sm:border-x border-dashed border-lm-line2">
        <div className="absolute inset-x-0 top-0 border-t border-dashed border-lm-line2" />
        <div className="px-5 sm:px-10 lg:px-14 py-8 flex flex-col sm:flex-row gap-4 justify-between text-[13px] text-lm-ink3">
          <span>Prepared for Hydraquip · All SKUs, prices, orders and customers shown are illustrative. No affiliation or system access implied.</span>
          <span>© {new Date().getFullYear()} Lumni</span>
        </div>
      </div>
    </footer>
  );
}
