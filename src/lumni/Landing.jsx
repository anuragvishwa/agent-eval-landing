import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Check, Github, Linkedin, Minus, Play, Plus } from 'lucide-react';
import { AgentTimeline, STEPS } from './AgentTimeline';
import { Bento } from './Bento';
import { Catalog } from './Catalog';
import { Pricing, RiskReport } from './Commercial';
import { Film, openFilm } from './Film';
import { HeroArt } from './HeroArt';
import { LiveDemo } from './LiveDemo';
import { SkillInstall } from './SkillInstall';
import { Zoom } from './Zoom';
import {
  CALL_LABEL, CopyCommand, Eyebrow, Heading, Note, Primary, Secondary, Section, Title, ease, rise,
} from './ui';
import {
  DEMO_URL, GITHUB_URL, LINKEDIN_URL, NPM_URL, PRIVACY_URL, SELF_HOST_URL, SIGNIN_URL, SIGNUP_URL, TERMS_URL, TRY_COMMAND,
} from '../lib/links';

export function Landing() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen bg-[#f2f2f5] text-lm-ink font-display antialiased selection:bg-lm-soft"
        style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(13,14,20,.045) 0 1px, transparent 1px 9px)' }}
      >
        <Nav />
        <main className="overflow-x-clip">
          <Hero />
          <Stack />
          <HowItWorks />
          <WhatYouGet />
          <LiveDemo />
          <Code />
          <Decisions />
          <Catches />
          <Section id="report"><RiskReport /></Section>
          <Section id="pricing"><Pricing /></Section>
          <Faq />
          <End />
        </main>
        <Footer />
        <StickyCta />
        <Zoom />
        <Film />
      </div>
    </MotionConfig>
  );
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

const NAV = [['How it works', '#how'], ['Product', '#product'], ['Live demo', '#demo'], ['Pricing', '#pricing'], ['FAQ', '#faq']];

function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [hover, setHover] = useState(null);
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-[#fbfbfd]/85 backdrop-blur-md">
      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Logo />
        <LayoutGroup>
          <div onMouseLeave={() => setHover(null)} className="hidden lg:flex items-center rounded-xl border border-lm-line bg-white/80 p-1 text-[14px] text-lm-ink2 shadow-[0_1px_2px_rgba(0,0,0,.03)]">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} onMouseEnter={() => setHover(h)} className="relative px-3 py-1.5 rounded-lg hover:text-lm-ink transition-colors">
                {hover === h && <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-lg bg-lm-wash" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className="relative">{l}</span>
              </a>
            ))}
          </div>
        </LayoutGroup>
        <div className="flex items-center gap-3">
          <span className="hidden xl:inline-flex items-center gap-2 font-mono text-[12px] text-lm-ink3">
            <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-lm-allow opacity-50 animate-ping" /><span className="relative w-2 h-2 rounded-full bg-lm-allow" /></span>
            watch-only by default
          </span>
          <a href={SIGNIN_URL} className="hidden sm:inline-flex rounded-[10px] border border-lm-line2 bg-white px-3 py-1.5 text-[14px] font-medium hover:border-lm-ink3 transition-colors">Sign in</a>
          <Primary className="!py-1.5 !px-3 !text-[14px]">Book a call</Primary>
        </div>
      </div>
      <div className="relative max-w-[1320px] mx-auto h-px bg-lm-line">
        <motion.div className="absolute inset-0 bg-lm-accent origin-left" style={{ scaleX: progress }} />
      </div>
    </nav>
  );
}

/* ---------- hero ---------- */

function Hero() {
  const intro = (d) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease } });
  return (
    <section className="relative pt-16">
      <div className="relative mx-auto max-w-[1320px] bg-[#fbfbfd] sm:border-x border-dashed border-lm-line2 overflow-hidden">
        {/* isometric floor grid, fading out from the middle */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(30deg, transparent 0 43px, rgba(91,75,245,.07) 43px 44px), repeating-linear-gradient(150deg, transparent 0 43px, rgba(91,75,245,.07) 43px 44px)',
            maskImage: 'radial-gradient(70% 60% at 50% 78%, #000 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(70% 60% at 50% 78%, #000 30%, transparent 75%)',
          }}
        />
        <div className="relative px-5 sm:px-10 pt-8 sm:pt-10 text-center">
          <motion.div {...intro(0)} className="flex justify-center">
            <a
              href="#film"
              onClick={(e) => { e.preventDefault(); openFilm(); }}
              className="group inline-flex items-center gap-2 rounded-full border border-lm-line bg-white pl-1 pr-3 py-1 text-[13.5px] text-lm-ink2 shadow-[0_1px_2px_rgba(0,0,0,.04)] hover:text-lm-ink"
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-lm-accent px-2 py-0.5 text-[11.5px] font-medium text-white"><Play className="w-3 h-3" aria-hidden /> Film</span>
              See it catch a double refund in 40s
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </motion.div>
          {/* The headline paints without a fade: it is the page's largest text. */}
          <h1 className="mt-5 mx-auto max-w-[960px] text-[38px] sm:text-[54px] lg:text-[62px] font-medium tracking-[-0.05em] leading-[1.02]">
            Catch AI agent failures that{' '}
            <span className="relative inline-block text-lm-accent">
              look like success
              <svg aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute left-0 -bottom-1 sm:-bottom-2 w-full h-[10px]">
                <motion.path d="M2 8 C 70 2, 150 2, 298 7" fill="none" stroke="#5b4bf5" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease, delay: 0.6 }} />
              </svg>
            </span>
            .
          </h1>
          <p className="mt-5 mx-auto max-w-[640px] text-[17px] sm:text-[18px] text-lm-ink2 leading-relaxed">
            Detect duplicate actions, conflicting updates, and false success claims across your business systems. Start in watch-only mode in minutes.
          </p>
          <motion.div {...intro(0.15)} id="hero-cta" className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Primary>{CALL_LABEL}</Primary>
            <CopyCommand command={TRY_COMMAND} />
          </motion.div>
          <motion.p {...intro(0.25)} className="mt-4 text-[13.5px] text-lm-ink2">
            Starts watch-only (never blocks day 1) · Works with LangGraph, Temporal, OpenAI Agents &amp; MCP
          </motion.p>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] sm:w-[clamp(320px,calc((100svh_-_505px)_*_1.38),620px)] sm:max-w-none px-4 sm:px-0 mt-6 sm:mt-4 pb-6">
          <Note className="hidden md:block absolute left-[-150px] lg:left-[-215px] top-[24%]" delay={1.4}>
            the little indigo block?<br />that’s the whole product
          </Note>
          <HeroArt />
        </div>
      </div>
    </section>
  );
}

/* ---------- the high-stakes stack ---------- */

const STACK = ['Stripe Refunds', 'Shopify Orders', 'NetSuite / QuickBooks', 'Zendesk / Gorgias', 'Salesforce / HubSpot'];

function Stack() {
  return (
    <Section inner="py-7 sm:py-8">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
        <div className="shrink-0 font-mono text-[12px] text-lm-ink3 uppercase tracking-[0.08em]">Built for the systems<br className="hidden lg:block" /> you can’t afford to break</div>
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[16px] sm:text-[17px] font-medium tracking-[-0.01em]">
          {STACK.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: 0.1 + i * 0.08 }}
              className="flex items-center gap-3"
            >
              {i > 0 && <span aria-hidden className="text-lm-line2">·</span>}
              {s}
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------- how it works: the scripted day, then try → init → protect ---------- */

function HowItWorks() {
  const [step, setStep] = useState(0);
  const seek = useRef(null);
  const start = [
    ['See it work', 'Sample agents make real mistakes in a sample workspace, and you watch Lumni catch them.', TRY_COMMAND],
    ['Connect your agent', 'In its folder. Lumni only watches: you see what it would stop, and nothing is blocked.', 'npx lumniverse init'],
    ['Protect', 'When the record shows it only stops real problems, turn it on per action.', null],
  ];
  return (
    <Section id="how">
      <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-14 items-start">
        <motion.div {...rise()}>
          <Eyebrow className="mb-5">How it works</Eyebrow>
          <Title>From agent call<br className="hidden sm:block" /> to proven result.</Title>
          <ol className="mt-10 hidden lg:block">
            {STEPS.map((s, i) => (
              <li key={s.label} className="border-t border-dashed border-lm-line2 last:border-b">
                <button type="button" onClick={() => seek.current?.(i)} className="w-full text-left py-3.5 group">
                  <div className="flex items-baseline gap-4">
                    <span className={`font-mono text-[12px] transition-colors ${i === step ? 'text-lm-accent' : 'text-lm-ink3'}`}>0{i + 1}</span>
                    <span className={`text-[16px] transition-colors ${i === step ? 'text-lm-ink font-medium' : 'text-lm-ink3 group-hover:text-lm-ink2'}`}>{s.label}</span>
                  </div>
                  <AnimatePresence initial={false}>
                    {i === step && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="pl-[34px] text-[14px] text-lm-ink2 overflow-hidden"
                      >
                        <span className="block pt-1.5">{s.text}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {i === step && (
                    <motion.span layoutId="how-bar" className="block mt-3 ml-[34px] h-px bg-lm-accent" style={{ width: 48 }} />
                  )}
                </button>
              </li>
            ))}
          </ol>
        </motion.div>
        <motion.div {...rise(1, 26)} className="min-w-0">
          <div className="relative rounded-2xl border border-lm-line bg-[#fafafc] p-2 sm:p-4">
            <div aria-hidden className="absolute inset-0 rounded-2xl opacity-60" style={{ backgroundImage: 'radial-gradient(#e2e2ea 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
            <div className="relative"><AgentTimeline onStep={setStep} seekRef={seek} /></div>
          </div>
        </motion.div>
      </div>

      <div className="mt-16 sm:mt-20 grid md:grid-cols-3 border-y border-dashed border-lm-line2 md:divide-x divide-dashed divide-lm-line2 -mx-5 sm:-mx-10 lg:-mx-14">
        {start.map(([t, d, cmd], i) => (
          <motion.div key={t} {...rise(i)} className={`px-5 sm:px-8 py-8 flex flex-col ${i > 0 ? 'border-t md:border-t-0 border-dashed border-lm-line2' : ''}`}>
            <div className="font-mono text-[12px] text-lm-ink3">0{i + 1}</div>
            <div className="mt-3 text-[20px] font-medium tracking-[-0.02em]">{t}</div>
            <p className="mt-2 text-[14.5px] text-lm-ink2 leading-relaxed flex-1">{d}</p>
            <div className="mt-5">
              {cmd ? <CopyCommand command={cmd} /> : <span className="inline-flex items-center gap-2 font-mono text-[13px] text-lm-accent">Settings → Protect</span>}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- what you get ---------- */

function WhatYouGet() {
  return (
    <Section id="product">
      <Heading
        kicker="What you get"
        title="The dangerous parts of agent actions, handled."
        lead="Retries, stale reads, people and agents on the same record, tools that say OK when nothing happened. Plain rules catch each one before it costs you."
        className="mb-12 sm:mb-14"
      />
      <Bento />
    </Section>
  );
}

/* ---------- it's one check: code tabs and the skill ---------- */

const CODE = {
  TypeScript: [
    ['k', 'const'], [' d = '], ['k', 'await'], [' lumni.'], ['f', 'checkAction'], ['({\n'],
    ['  actor_id: '], ['s', "'support-agent'"], [', work_id: ticket.id,\n'],
    ['  operation: '], ['s', "'stripe.refund'"], [',\n'],
    ['  effect_key: '], ['s', '`refund:${order.id}`'], [',\n'],
    ['});\n'],
    ['k', 'if'], [' ('], ['f', 'shouldExecute'], ['(d)) {\n'],
    ['  '], ['k', 'await'], [' stripe.refunds.create({ charge });\n'],
    ['}'],
  ],
  Python: [
    ['d = lumni.'], ['f', 'check_action'], ['({\n'],
    ['    '], ['s', '"actor_id"'], [': '], ['s', '"support-agent"'], [', '], ['s', '"work_id"'], [': ticket_id,\n'],
    ['    '], ['s', '"operation"'], [': '], ['s', '"stripe.refund"'], [',\n'],
    ['    '], ['s', '"effect_key"'], [': '], ['s', 'f"refund:{order_id}"'], [',\n'],
    ['})\n'],
    ['k', 'if'], [' '], ['f', 'should_execute'], ['(d):\n'],
    ['    stripe.Refund.create(charge=charge_id)'],
  ],
  Go: [
    ['key := '], ['s', '"refund:"'], [' + orderID\n'],
    ['d, err := client.'], ['f', 'CheckAction'], ['(ctx, protocol.ActionCheckInput{\n'],
    ['    ActorID: '], ['s', '"support-agent"'], [', WorkID: ticketID,\n'],
    ['    Operation: '], ['s', '"stripe.refund"'], [', EffectKey: &key,\n'],
    ['})\n'],
    ['k', 'if'], [' err == nil && lumni.'], ['f', 'RequireExecution'], ['(d) == nil {\n'],
    ['    refund(orderID)\n'],
    ['}'],
  ],
};
const TONE = { k: 'text-[#5b4bf5]', f: 'text-[#0b7a6a]', s: 'text-[#b4530c]' };
const FILES = { TypeScript: 'refund.ts', Python: 'refund.py', Go: 'refund.go' };
const TABS = [...Object.keys(CODE), 'Coding agent'];

function CodeBlock({ lang }) {
  const lines = [];
  let cur = [];
  CODE[lang].forEach(([a, b], i) => {
    const [tone, text] = b === undefined ? [null, a] : [a, b];
    text.split('\n').forEach((part, j, all) => {
      if (part) cur.push(<span key={`${i}-${j}`} className={tone ? TONE[tone] : ''}>{part}</span>);
      if (j < all.length - 1) { lines.push(cur); cur = []; }
    });
  });
  if (cur.length) lines.push(cur);
  const hot = lines.findIndex((l) => l.some((s) => String(s.props.children).includes('refund:')));
  return (
    <pre tabIndex={0} className="relative font-mono text-[12.5px] sm:text-[13px] leading-[1.9] overflow-x-auto py-4">
      {lines.map((l, n) => (
        <div key={n} className="relative flex">
          {n === hot && (
            <motion.span
              aria-hidden
              className="absolute inset-y-0 left-0 right-0 bg-lm-soft border-l-2 border-lm-accent"
              initial={{ opacity: 0, scaleX: 0.6 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.5, ease, delay: 0.25 }}
              style={{ originX: 0 }}
            />
          )}
          <span className="relative w-10 shrink-0 select-none pr-4 text-right text-lm-ink3/60">{n + 1}</span>
          <span className="relative pr-6 whitespace-pre text-lm-ink">{l}</span>
        </div>
      ))}
    </pre>
  );
}

function Code() {
  const [tab, setTab] = useState('TypeScript');
  return (
    <Section id="skill">
      <Heading center kicker="One call, before the action" title="It’s just your code." lead="One check in front of the refund, the email or the CRM write. Plain, deterministic rules answer it. No model decides, so it adds no LLM latency." className="mb-10" />
      <motion.div {...rise(1)} className="flex justify-center mb-6">
        <LayoutGroup>
          <div role="tablist" className="inline-flex max-w-full overflow-x-auto rounded-xl border border-lm-line bg-white p-1 shadow-[0_1px_2px_rgba(0,0,0,.03)]">
            {TABS.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={t === tab} onClick={() => setTab(t)} className={`relative whitespace-nowrap px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[13px] sm:text-[13.5px] transition-colors ${t === tab ? 'text-lm-ink font-medium' : 'text-lm-ink3 hover:text-lm-ink2'}`}>
                {t === tab && <motion.span layoutId="code-tab" className="absolute inset-0 rounded-lg bg-lm-wash" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </motion.div>

      <motion.div {...rise(2, 24)}>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }}>
            {tab === 'Coding agent' ? (
              <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 items-center rounded-2xl border border-lm-line bg-[#fafafc] p-5 sm:p-8">
                <div>
                  <div className="text-[20px] font-medium tracking-[-0.02em]">Let your coding agent add it.</div>
                  <p className="mt-2 text-[15px] text-lm-ink2 leading-relaxed">One command teaches Claude Code, Cursor, Codex or Copilot how to put Lumni in front of your agent’s actions. Then ask: “Add Lumni to the refund step.”</p>
                  <div className="mt-5"><CopyCommand command="npx skills add lumnihq/lumni" /></div>
                </div>
                <SkillInstall />
              </div>
            ) : (
              <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] rounded-2xl border border-lm-line bg-white overflow-hidden shadow-[0_30px_60px_-40px_rgba(40,30,120,.4)]">
                <div className="min-w-0 border-b lg:border-b-0 lg:border-r border-lm-line">
                  <div className="flex items-center justify-between h-10 px-4 border-b border-lm-line">
                    <span className="font-mono text-[12px] text-lm-ink2">{FILES[tab]}</span>
                    <CopyHint />
                  </div>
                  <CodeBlock lang={tab} />
                </div>
                <div className="min-w-0 bg-[#fafafc]">
                  <div className="flex items-center justify-between h-10 px-4 border-b border-lm-line">
                    <span className="font-mono text-[12px] text-lm-ink2">second call · same effect_key</span>
                    <span className="rounded bg-lm-soft px-1.5 py-0.5 font-mono text-[11px] text-lm-accent">stopped</span>
                  </div>
                  <pre className="font-mono text-[12.5px] leading-[1.9] px-5 py-4 text-lm-ink2 overflow-x-auto">
{`{
  "decision": `}<span className="text-lm-accent">"stop"</span>{`,
  "reason": "same effect already ran",
  "effect_key": "refund:4821",
  "first_seen": "2:14:09 PM",
  "decided_by": "rule, no model"
}`}
                  </pre>
                  <div className="px-5 pb-5 font-mono text-[11.5px] text-lm-ink3">Watch-only workspaces record this and let it run.</div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 grid sm:grid-cols-3 gap-6 text-[14.5px]">
        {[
          ['No AI decides', 'The same effect twice, data that changed, someone on the record, or a rule you set.'],
          ['TypeScript, Python, Go', 'Adapters for LangGraph, OpenAI Agents, Temporal and MCP.'],
          ['Open SDKs', 'The SDKs, the CLI and the skill are Apache-2.0.'],
        ].map(([t, d], i) => (
          <motion.div key={t} {...rise(i)} className="border-t border-dashed border-lm-line2 pt-4">
            <div className="font-medium">{t}</div>
            <p className="mt-1 text-lm-ink2 leading-relaxed">{d}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function CopyHint() {
  return <a href={`${GITHUB_URL}/blob/main/docs/sdk.md`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-[11.5px] text-lm-ink3 hover:text-lm-ink">SDK docs <ArrowUpRight className="w-3 h-3" /></a>;
}

/* ---------- decisions, scrolling by ---------- */

const DECISIONS = [
  ['S', '#635bff', 'Stripe refund $840 · Order #4821', 'Retry after timeout', 'Repeat stopped · $840 kept'],
  ['NS', '#125580', 'NetSuite AP invoice #9021', 'Agent said done', 'Half-finished · flagged'],
  ['G', '#0f1a2b', 'Gorgias ticket #1183', 'Human rep editing', 'Agent waited its turn'],
  ['Sh', '#5e8e3e', 'Shopify order #10342 · cancel', 'Order changed after read', 'Re-read before write'],
  ['HS', '#ff7a59', 'HubSpot deal #7731 · stage', 'Rep edited 40s earlier', 'Overwrite blocked'],
  ['QB', '#2ca01c', 'QuickBooks bill #3317', 'Second payment run', 'Paid once'],
  ['S', '#635bff', 'Stripe refund $1,200 · Order #5530', 'Over the $500 rule', 'Approved in Slack'],
  ['SF', '#0b9be3', 'Salesforce opp · Q4 renewal', 'Two agents, one record', 'One at a time'],
  ['Z', '#17494d', 'Zendesk ticket #7781', 'Second agent replying', 'Joined the first reply'],
  ['Sh', '#5e8e3e', 'Shopify refund $64 · Order #4790', 'Read back from Shopify', 'Proven'],
];

function DecisionCard({ d: [l, bg, what, why, verdict] }) {
  return (
    <div className="w-[300px] shrink-0 rounded-xl border border-lm-line bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,.03)]">
      <div className="flex items-center gap-2.5">
        <span className="w-6 h-6 shrink-0 rounded-md text-white text-[10px] font-bold flex items-center justify-center" style={{ background: bg }}>{l}</span>
        <span className="text-[13.5px] font-medium truncate">{what}</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 text-[12.5px]">
        <span className="text-lm-ink2 truncate">{why}</span>
        <span className="shrink-0 inline-flex items-center gap-1 font-medium text-lm-accent"><Check className="w-3.5 h-3.5" />{verdict}</span>
      </div>
    </div>
  );
}

function Row({ items, reverse }) {
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className="flex gap-3 pr-3 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ '--marquee-dur': '70s', animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {[...items, ...items].map((d, i) => <DecisionCard key={i} d={d} />)}
      </div>
    </div>
  );
}

function Decisions() {
  return (
    <Section inner="py-20 sm:py-24">
      <div className="grid lg:grid-cols-[auto_1fr] gap-6 lg:gap-12 items-end mb-12">
        <motion.blockquote {...rise()} className="relative max-w-2xl text-[26px] sm:text-[34px] font-medium tracking-[-0.035em] leading-[1.15]">
          <span aria-hidden className="absolute -left-1 -top-8 sm:-left-10 sm:-top-3 font-serif text-[56px] leading-none text-lm-line2">“</span>
          Each line is a decision from a plain rule, made before the action reached a real system.
        </motion.blockquote>
        <motion.div {...rise(1)} className="lg:text-right font-mono text-[12px] text-lm-ink3">Sample decisions · hover to pause</motion.div>
      </div>
      <div className="space-y-3 -mx-5 sm:-mx-10 lg:-mx-14">
        <Row items={DECISIONS.slice(0, 5)} />
        <Row items={DECISIONS.slice(5)} reverse />
      </div>
    </Section>
  );
}

/* ---------- the twelve problems ---------- */

function Catches() {
  return (
    <Section id="catches">
      <Heading kicker="What Lumni catches" title="Twelve ways agents go wrong. One place that handles them." className="mb-12" />
      <Catalog />
    </Section>
  );
}

/* ---------- faq ---------- */

const faqs = [
  ['Will Lumni break my agents on day one?', 'No. New workspaces only watch: Lumni records what it would have stopped and lets everything through until you turn protection on, per action.'],
  ['What do we do for Enterprise teams?', 'In 48 hours we wire Lumni into your LangGraph, Temporal or MCP stack in watch-only and send you the Shadow-Mode Risk Report. We build read-back verifiers for the systems you use (Stripe, Shopify, your ERP or CRM) and work with you in a dedicated Slack channel. If we don’t catch a real bug in week 1, you pay $0.'],
  ['Does an AI decide what gets stopped?', 'No. Whether an action runs is decided by plain, deterministic rules: the same effect twice, data that changed, someone else on the record, or a rule you set. There is no model in the path, so there is no LLM latency.'],
  ['What counts as an event?', 'One call from an agent asking about an action it’s about to take. Reads, dashboards and people using the console are free.'],
  ['What’s the difference between try and init?', <><code className="font-mono text-lm-ink">try</code> runs sample agents in a sample workspace so you can see Lumni catch real mistakes. <code className="font-mono text-lm-ink">init</code> connects your own agent to your real workspace, in watch-only.</>],
  ['Is my data safe? Can we self-host?', <>Each workspace is isolated, keys are hashed, and we never sell your data or train on it. Read the <a className="text-lm-accent underline underline-offset-2" href={PRIVACY_URL}>privacy policy</a>. The source is on <a className="text-lm-accent underline underline-offset-2" href={SELF_HOST_URL} target="_blank" rel="noopener noreferrer">GitHub</a> if you run it yourself.</>],
  ['How do I disconnect a machine?', 'Settings → Machines and keys. Each connected machine has a Disconnect button; it’s refused from its next call.'],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq">
      <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-16">
        <motion.div {...rise()}>
          <Eyebrow className="mb-5">FAQ</Eyebrow>
          <h2 className="text-[34px] sm:text-[40px] font-medium tracking-[-0.045em] leading-[1.06]">Things CTOs ask before they turn it on</h2>
          <p className="mt-5 text-[15px] text-lm-ink2 leading-relaxed">Didn’t find yours? <a className="text-lm-ink underline decoration-lm-line2 underline-offset-4 hover:decoration-lm-ink" href={DEMO_URL} target="_blank" rel="noopener noreferrer">Book 15 minutes</a> or <a className="text-lm-ink underline decoration-lm-line2 underline-offset-4 hover:decoration-lm-ink" href="mailto:privacy@lumniverse.com">write to us</a>.</p>
        </motion.div>
        <motion.div {...rise(1)} className="border-t border-lm-line">
          {faqs.map(([q, a], i) => {
            const on = open === i;
            return (
              <div key={q} className="border-b border-lm-line">
                <h3>
                  <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)} className="w-full flex items-center justify-between gap-6 py-5 text-left text-[16.5px] font-medium hover:text-lm-ink">
                    {q}
                    <span className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center transition-colors duration-300 ${on ? 'bg-lm-ink text-white' : 'border border-lm-line2 text-lm-ink2'}`}>
                      {on ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
                      <p className="pb-6 pr-10 text-[15px] text-lm-ink2 leading-relaxed">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------- end ---------- */

function End() {
  return (
    <Section id="end-cta">
      <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-10 lg:gap-0 items-center">
        <motion.div {...rise()} className="lg:pr-14">
          <h2 className="text-[44px] sm:text-[64px] font-medium tracking-[-0.05em] leading-[1]">Let your agents act.<br />Once.</h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <CopyCommand command={TRY_COMMAND} />
            <Note arrow="down-left" className="hidden sm:block -mt-10" delay={0.5}>sample agents, real mistakes</Note>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Primary>{CALL_LABEL}</Primary>
            <Secondary href={SIGNUP_URL}>Start watch-only</Secondary>
          </div>
        </motion.div>
        <motion.div {...rise(1)} className="lg:border-l border-lm-line lg:pl-12 py-2">
          <p className="text-[15px] text-lm-ink2 leading-relaxed">Wiring it into a LangGraph or Temporal stack? Book 15 minutes and we’ll look at your riskiest action together.</p>
          <div className="mt-5 font-hand text-[30px] text-lm-ink leading-none -rotate-3 origin-left">Anurag</div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-lm-ink3">Founder, Lumni</div>
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------- footer ---------- */

function Wordmark() {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`);
    ref.current.style.setProperty('--r', '220px');
  };
  const leave = () => ref.current.style.setProperty('--r', '0px');
  const text = 'text-[26vw] lg:text-[300px] font-semibold tracking-[-0.07em] leading-[0.8] text-center';
  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      aria-hidden
      className="relative select-none overflow-hidden h-[17vw] lg:h-[200px]"
      style={{ '--x': '50%', '--y': '50%', '--r': '0px' }}
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease }}
    >
      <div className={`${text} text-[#ececf2]`}>Lumni</div>
      <div
        className={`${text} absolute inset-0 text-lm-accent`}
        style={{
          maskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y), #000 0%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y), #000 0%, transparent 100%)',
          transition: 'mask-size .3s',
        }}
      >
        Lumni
      </div>
    </motion.div>
  );
}

function Footer() {
  const cols = [
    ['Product', [['How it works', '#how'], ['Pricing', '#pricing'], ['Live demo', '#demo'], ['The film', '#film'], ['Log in', SIGNIN_URL]]],
    ['Developers', [['The Lumni skill', '#skill'], ['SDKs', `${GITHUB_URL}/blob/main/docs/sdk.md`], ['npm: lumniverse', NPM_URL], ['llms.txt', '/llms.txt'], ['GitHub', GITHUB_URL]]],
    ['Company', [['Book a call', DEMO_URL], ['Contact', 'mailto:privacy@lumniverse.com'], ['Privacy', PRIVACY_URL], ['Terms', TERMS_URL]]],
  ];
  return (
    <footer className="relative">
      <div className="relative mx-auto max-w-[1320px] bg-[#fbfbfd] sm:border-x border-dashed border-lm-line2">
        <div className="absolute inset-x-0 top-0 border-t border-dashed border-lm-line2" />
        <div className="px-5 sm:px-10 lg:px-14 pt-14 pb-10 grid gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 text-[14px] text-lm-ink2 leading-relaxed max-w-xs">Deterministic guardrails for the actions your AI agents take on Stripe, Shopify, ERPs and CRMs.</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-lm-line bg-white px-2.5 py-1 font-mono text-[11.5px] text-lm-ink2">
              <span className="w-1.5 h-1.5 rounded-full bg-lm-allow" /> watch-only by default
            </div>
          </div>
          {cols.map(([t, links]) => (
            <div key={t}>
              <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-lm-ink3 mb-4">{t}</div>
              <ul className="space-y-2.5">
                {links.map(([l, h]) => (
                  <li key={l}>
                    <a
                      href={h}
                      onClick={h === '#film' ? (e) => { e.preventDefault(); openFilm(); } : undefined}
                      {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-[14px] text-lm-ink2 hover:text-lm-ink transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-5 sm:mx-10 lg:mx-14 py-5 border-t border-lm-line flex flex-col sm:flex-row gap-3 justify-between text-[13px] text-lm-ink3">
          <span>© {new Date().getFullYear()} Chainslice Inc · Lumni</span>
          <span className="flex items-center gap-5">
            <a href="mailto:privacy@lumniverse.com" className="hover:text-lm-ink">privacy@lumniverse.com</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-lm-ink"><Github className="w-4 h-4" /></a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Anurag Vishwa on LinkedIn" className="hover:text-lm-ink"><Linkedin className="w-4 h-4" /></a>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-lm-ink">Back to top ↑</a>
          </span>
        </div>
        <Wordmark />
      </div>
    </footer>
  );
}

/* ---------- mobile: the main action stays in reach ---------- */

function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const hero = document.getElementById('hero-cta');
      const end = document.getElementById('end-cta');
      const past = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 600;
      const atEnd = end ? end.getBoundingClientRect().top < window.innerHeight : false;
      setShow(past && !atEnd);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return (
    <div
      aria-hidden={!show}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-lm-line bg-[#fbfbfd]/95 backdrop-blur px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-transform duration-300 ${show ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} className="flex items-center justify-center gap-2 rounded-[10px] bg-lm-accent px-5 py-3 text-[15px] font-medium text-white">
        {CALL_LABEL}
      </a>
      <p className="mt-1.5 text-center text-xs text-lm-ink2">Starts watch-only · never blocks day 1</p>
    </div>
  );
}
