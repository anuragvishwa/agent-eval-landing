import { motion } from 'framer-motion';
import { ArrowUpRight, Check, FileText, ShieldCheck } from 'lucide-react';
import { DEMO_URL, GITHUB_URL, SELF_HOST_URL, SIGNUP_URL } from '../lib/links';
import { CALL_LABEL, CountUp, Eyebrow, Note, Primary, Secondary, Title, ease, rise } from './ui';

/* ---------- the 48-hour watch-only risk report ---------- */

const headline = [
  { n: 3, label: 'duplicate payment retries caught', sub: <><b className="text-lm-ink font-semibold">$<CountUp to={1840} /></b> saved</> },
  { n: 6, label: 'human-rep overwrites it would have blocked', sub: 'Gorgias and HubSpot' },
  { n: 2, label: 'half-finished ERP writes flagged', sub: 'NetSuite, read back' },
];

const findings = [
  ['Tue 2:14 PM', 'Stripe refund $840 · Order #4821', 'Retry after a timeout', 'Would stop: repeat', 'text-lm-accent bg-lm-soft'],
  ['Tue 4:02 PM', 'Gorgias ticket #1183', 'Human rep editing', 'Would hold: person first', 'text-[#1f5fd6] bg-[#eef4ff]'],
  ['Wed 9:41 AM', 'NetSuite AP invoice #9021', 'Agent said done; not in NetSuite', 'Flagged: half-finished', 'text-lm-bad bg-lm-badbg/70'],
  ['Wed 11:20 AM', 'Shopify order #10342 · cancel', 'Order changed after read', 'Would re-read: stale', 'text-[#c2570c] bg-[#fff2e2]'],
];

export function RiskReport() {
  return (
    <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14 items-start">
      <motion.div {...rise()} className="lg:sticky lg:top-28">
        <Eyebrow className="mb-5">After 48 hours in watch-only</Eyebrow>
        <Title>See what it would have caught. Then decide.</Title>
        <p className="mt-5 text-[17px] text-lm-ink2 leading-relaxed">
          Watch-only never blocks. It records every action it would have stopped, and after two days you get a risk report with dollar amounts, systems and the exact records.
        </p>
        <ul className="mt-6 space-y-2.5 text-[15px]">
          {['Every repeat, stale write and collision, with what it would have cost', 'Which actions to protect first', 'Something you can forward to your CFO'].map((t) => (
            <li key={t} className="flex items-start gap-2.5"><Check className="w-4 h-4 mt-1 shrink-0 text-lm-accent" /> {t}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Primary>Get the report in a sprint</Primary>
          <Secondary href={SIGNUP_URL}>Start watch-only</Secondary>
        </div>
      </motion.div>

      <motion.div {...rise(1)} className="relative">
        <div className="relative overflow-hidden rounded-2xl border border-lm-line bg-white shadow-[0_30px_60px_-36px_rgba(40,30,120,.45)]">
          {/* a scan line passes once as it appears */}
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-lm-soft/80 to-transparent z-10 pointer-events-none"
            initial={{ top: '-20%' }}
            whileInView={{ top: '110%' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.3 }}
          />
          <div className="flex items-center justify-between gap-3 border-b border-lm-line px-5 py-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <FileText className="w-4 h-4 text-lm-accent shrink-0" />
              <span className="text-[14px] font-medium truncate">Watch-only risk report</span>
              <span className="hidden sm:inline font-mono text-[11.5px] text-lm-ink3">48h · 14,212 checks</span>
            </div>
            <span className="shrink-0 rounded-full border border-dashed border-lm-line2 px-2 py-0.5 font-mono text-[10.5px] text-lm-ink3">sample</span>
          </div>

          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-dashed divide-lm-line2">
            {headline.map((h, i) => (
              <motion.div key={h.label} {...rise(i + 1, 10)} className="px-5 py-5">
                <div className="text-[44px] font-medium tracking-[-0.04em] leading-none"><CountUp to={h.n} duration={0.9} /></div>
                <div className="mt-2 text-[14px] leading-snug">{h.label}</div>
                <div className="mt-1 font-mono text-[11.5px] text-lm-ink3">{h.sub}</div>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-lm-line">
            <div className="px-5 pt-4 pb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-lm-ink3">Top findings</div>
            <ul>
              {findings.map(([when, what, why, verdict, tone], i) => (
                <motion.li
                  key={what}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, ease, delay: 0.5 + i * 0.12 }}
                  className="grid grid-cols-[1fr_auto] sm:grid-cols-[92px_1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-3 border-t border-dashed border-lm-line first:border-t-0"
                >
                  <span className="hidden sm:block font-mono text-[11.5px] text-lm-ink3">{when}</span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-medium truncate">{what}</div>
                    <div className="text-[12.5px] text-lm-ink2 truncate">{why}</div>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold whitespace-nowrap ${tone}`}>{verdict}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-lm-line bg-[#fafafc] px-5 py-3.5">
            <span className="flex items-center gap-2 text-[13px] text-lm-ink2"><ShieldCheck className="w-4 h-4 text-lm-accent" /> Next: protect <b className="text-lm-ink font-semibold">stripe.refund</b> and <b className="text-lm-ink font-semibold">netsuite.invoice</b></span>
            <span className="font-mono text-[11.5px] text-lm-ink3">nothing was blocked</span>
          </div>
        </div>
        <Note arrow="down-left" className="hidden xl:block absolute -right-6 -top-16 text-right" arrowClass="ml-auto -mt-1 rotate-[70deg]" delay={0.9}>
          the line your CFO reads
        </Note>
      </motion.div>
    </div>
  );
}

/* ---------- pricing ---------- */

const plans = [
  {
    key: 'watch',
    name: 'Watch-only',
    tagline: 'See what your agents would break.',
    price: '$0', per: '/mo',
    usage: '1,000 events/mo included',
    cta: 'Start watch-only', href: SIGNUP_URL, kind: 'secondary',
    features: [
      '1,000 events/mo',
      'Watch-only: records, never blocks',
      'SDKs (TypeScript, Python, Go) + MCP gateway',
      'Coding-agent skill',
      'The full console and action record',
    ],
  },
  {
    key: 'production',
    name: 'Production',
    tagline: 'Protect live money-moving agents.',
    price: '$299', per: '/mo',
    usage: '+ $0.003 / event up to 1M, then $0.002 / event',
    cta: 'Start Production', href: SIGNUP_URL, kind: 'secondary',
    lead: 'Everything in Watch-only, plus',
    features: [
      'Pay per event, cheaper past 1M',
      'Stops repeats, stale writes and collisions',
      'Slack approvals for risky actions',
      'Read-back verification in the app',
      'Unlimited people and agents',
    ],
  },
  {
    key: 'sprint',
    name: 'Enterprise',
    tagline: 'We wire Lumni into your stack in 48 hours.',
    price: 'Custom', per: '',
    usage: 'Pricing tailored to your team',
    cta: CALL_LABEL, href: DEMO_URL, kind: 'primary', featured: true,
    lead: 'Everything in Production, plus',
    features: [
      'Hands-on integration: LangGraph, Temporal or MCP',
      '48-hour Shadow-Mode Risk Report',
      'Custom read-back verifiers: Stripe, Shopify, ERP, CRM',
      'A dedicated Slack channel with us',
    ],
    guarantee: '$0 if we don’t catch a real bug in week 1.',
  },
];

export function Pricing() {
  return (
    <>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-end">
        <motion.div {...rise()}>
          <Eyebrow className="mb-5">Pricing</Eyebrow>
          <Title>Priced for agents<br className="hidden sm:block" /> that move money.</Title>
        </motion.div>
        <motion.p {...rise(1)} className="text-[17px] text-lm-ink2 leading-relaxed max-w-md lg:mb-1">
          Start free in watch-only. Pay when Lumni protects live actions, or have us wire it into your stack and prove it on your own traffic in week 1.
        </motion.p>
      </div>

      <div className="relative mt-16 sm:mt-20">
        <Note arrow="down" className="hidden md:block absolute right-[12%] -top-[72px]" delay={0.6}>
          most teams start here
        </Note>
        <div className="grid md:grid-cols-3 border-y border-dashed border-lm-line2 md:divide-x divide-dashed divide-lm-line2 -mx-5 sm:-mx-10 lg:-mx-14">
          {plans.map((p, i) => (
            <motion.div
              key={p.key}
              {...rise(i)}
              className={`relative flex flex-col px-5 sm:px-8 py-8 sm:py-10 ${p.featured ? 'bg-[#f5f4ff]' : ''} ${i > 0 ? 'border-t md:border-t-0 border-dashed border-lm-line2' : ''}`}
            >
              {p.featured && (
                <motion.span
                  aria-hidden
                  className="absolute left-0 right-0 -top-px h-[2px] bg-lm-accent origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease, delay: 0.3 }}
                />
              )}
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[12.5px] uppercase tracking-[0.08em] text-lm-ink">{p.name}</h3>
              </div>
              <p className="mt-3 text-[15px] text-lm-ink2 min-h-[44px]">{p.tagline}</p>
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-[52px] font-medium tracking-[-0.05em] leading-none">{p.price}</span>
                {p.per && <span className="text-lm-ink2">{p.per}</span>}
              </div>
              <div className="mt-2 font-mono text-[12.5px] text-lm-ink2 min-h-[38px]">
                {p.usage}
              </div>
              <div className="mt-6">
                {p.kind === 'primary' ? (
                  <Primary href={p.href} className="w-full">{p.cta}</Primary>
                ) : (
                  <Secondary href={p.href} className="w-full">{p.cta}</Secondary>
                )}
              </div>
              <div className="mt-7 pt-6 border-t border-dashed border-lm-line2 flex-1">
                {p.lead && <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-lm-ink3 mb-3">{p.lead}</div>}
                <ul className="space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[14.5px] leading-snug">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-lm-accent" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              {p.guarantee && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease, delay: 0.6 }}
                  className="mt-6 rounded-xl border border-lm-accentline bg-white px-4 py-3 text-[14px] font-medium"
                >
                  {p.guarantee}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 gap-4 text-[13.5px] text-lm-ink2">
        <p><b className="text-lm-ink font-medium">One event</b> is one action an agent asks about before doing it: a refund, an email, a CRM write. Reads, dashboards and people using the console are free.</p>
        <p className="sm:text-right">
          Running it on your own servers? The source is on{' '}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 underline decoration-lm-line2 underline-offset-4 hover:text-lm-ink">GitHub<ArrowUpRight className="w-3 h-3" /></a>
          {' '}·{' '}
          <a href={SELF_HOST_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-lm-line2 underline-offset-4 hover:text-lm-ink">self-hosting guide</a>
        </p>
      </div>
    </>
  );
}
