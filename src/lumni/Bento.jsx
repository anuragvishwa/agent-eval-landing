import { AnimatePresence, motion } from 'framer-motion';
import { Check, Hash, Pencil, RefreshCw, X } from 'lucide-react';
import { ease, rise, useCycle } from './ui';

// "What you get": five small, looping scenes, one per thing Lumni does.

function Card({ title, text, className = '', children, i = 0 }) {
  return (
    <motion.div
      {...rise(i)}
      className={`group relative overflow-hidden rounded-2xl border border-lm-line bg-white shadow-[0_1px_2px_rgba(0,0,0,.03)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(40,30,120,.35)] ${className}`}
    >
      <div className="relative h-[210px] sm:h-[230px] border-b border-lm-line bg-[#fafafc] overflow-hidden">
        <div aria-hidden className="absolute inset-0 opacity-70" style={{ backgroundImage: 'radial-gradient(#e2e2ea 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
        <div className="relative h-full">{children}</div>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-[19px] font-medium tracking-[-0.02em]">{title}</h3>
        <p className="mt-1.5 text-[14.5px] text-lm-ink2 leading-relaxed">{text}</p>
      </div>
    </motion.div>
  );
}

const pill = 'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold';

/* 1. Two agents, one refund */
function Repeats() {
  const [ref, k] = useCycle(4, 1300);
  const rows = [
    { who: 'Support agent', fw: 'LangGraph', at: '2:14:09' },
    { who: 'Billing agent · retry', fw: 'OpenAI Agents', at: '2:14:11' },
  ];
  return (
    <div ref={ref} className="h-full flex items-center justify-center px-4 sm:px-8">
      <div className="w-full max-w-[460px] space-y-2.5">
        {rows.map((r, i) => {
          const shown = k >= i;
          const decided = k >= i + 1;
          return (
            <motion.div
              key={r.who}
              animate={{ opacity: shown ? 1 : 0.35, y: shown ? 0 : 4 }}
              transition={{ duration: 0.4, ease }}
              className="flex items-center gap-3 rounded-xl border border-lm-line bg-white px-3.5 py-2.5 shadow-sm"
            >
              <span className="w-7 h-7 shrink-0 rounded-md bg-[#635bff] text-white text-[11px] font-bold flex items-center justify-center">S</span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-medium truncate">Stripe refund $840 · Order #4821</div>
                <div className="font-mono text-[11px] text-lm-ink3 truncate">{r.who} · {r.fw} · {r.at}</div>
              </div>
              <AnimatePresence mode="wait">
                {decided ? (
                  <motion.span
                    key="d"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    className={`${pill} ${i === 0 ? 'bg-lm-allowbg text-lm-allow' : 'bg-lm-soft text-lm-accent'}`}
                  >
                    {i === 0 ? <><Check className="w-3 h-3" /> allowed</> : <><X className="w-3 h-3" /> repeat · stopped</>}
                  </motion.span>
                ) : (
                  <motion.span key="w" initial={{ opacity: 0 }} animate={{ opacity: shown ? 1 : 0 }} exit={{ opacity: 0 }} className="font-mono text-[11px] text-lm-ink3">checking…</motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
        <motion.div
          animate={{ opacity: k >= 2 ? 1 : 0, y: k >= 2 ? 0 : 6 }}
          transition={{ duration: 0.4, ease }}
          className="flex items-center justify-end gap-2 font-mono text-[12px] text-lm-ink2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-lm-accent" /> $840 kept · Stripe never saw the copy
        </motion.div>
      </div>
    </div>
  );
}

/* 2. Data changed under the agent */
function Reread() {
  const [ref, k] = useCycle(4, 1250);
  const steps = [
    ['Read price list', 'v41', 'text-lm-ink2'],
    ['Changed by Dana', 'v42', 'text-[#c2570c]'],
    ['Re-read, then write $45', 'v42', 'text-lm-allow'],
  ];
  return (
    <div ref={ref} className="h-full flex items-center justify-center px-5">
      <div className="w-full max-w-[260px] rounded-xl border border-lm-line bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between font-mono text-[11px] text-lm-ink3">
          <span>price_list · pro_plan</span>
          <motion.span key={k >= 2 ? 'b' : 'a'} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="rounded bg-lm-wash px-1.5">{k >= 2 ? 'v42' : 'v41'}</motion.span>
        </div>
        <div className="mt-3 space-y-2">
          {steps.map(([t, v, c], i) => (
            <motion.div
              key={t}
              animate={{ opacity: k > i ? 1 : 0.18, x: k > i ? 0 : -4 }}
              transition={{ duration: 0.35, ease }}
              className="flex items-center gap-2 text-[12.5px]"
            >
              {i === 1 ? <Pencil className="w-3.5 h-3.5 text-[#c2570c]" /> : i === 2 ? <RefreshCw className="w-3.5 h-3.5 text-lm-allow" /> : <Check className="w-3.5 h-3.5 text-lm-ink3" />}
              <span className={`flex-1 ${c}`}>{t}</span>
              <span className="font-mono text-[11px] text-lm-ink3">{v}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3. A person is on the record */
function PeopleFirst() {
  const [ref, k] = useCycle(4, 1400);
  const saved = k >= 2;
  return (
    <div ref={ref} className="h-full flex items-center justify-center px-5">
      <div className="w-full max-w-[270px] space-y-2.5">
        <div className="rounded-xl border border-lm-line bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-lm-pop text-[11px] font-bold flex items-center justify-center">A</span>
            <div className="min-w-0 flex-1">
              <div className="text-[12.5px] font-medium">Gorgias ticket #1183</div>
              <div className="text-[11px] text-lm-ink3">Human rep {saved ? 'saved' : 'editing'}</div>
            </div>
            {saved ? (
              <Check className="w-4 h-4 text-lm-allow" />
            ) : (
              <span className="flex gap-0.5">
                {[0, 1, 2].map((d) => (
                  <motion.i key={d} className="w-1 h-1 rounded-full bg-lm-ink3" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }} />
                ))}
              </span>
            )}
          </div>
        </div>
        <div className="rounded-xl border border-dashed border-lm-line2 bg-white/70 p-3">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-medium">Retention agent</span>
            <span className={`${pill} ${saved ? 'bg-lm-allowbg text-lm-allow' : 'bg-[#eef4ff] text-[#1f5fd6]'}`}>{saved ? 'goes now' : 'waiting its turn'}</span>
          </div>
          <div className="mt-2 h-1 rounded-full bg-lm-wash overflow-hidden">
            <motion.div className="h-full bg-[#93b8f5]" animate={{ width: saved ? '100%' : ['10%', '60%'] }} transition={{ duration: saved ? 0.4 : 2.6, ease: 'easeInOut' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. A yes in Slack */
function Approvals() {
  const [ref, k] = useCycle(4, 1300);
  const approved = k >= 2;
  return (
    <div ref={ref} className="h-full flex items-center justify-center px-5">
      <div className="w-full max-w-[280px] rounded-xl border border-lm-line bg-white p-3.5 shadow-sm">
        <div className="flex items-center gap-1.5 text-[11px] text-lm-ink3"><Hash className="w-3 h-3" /> agent-approvals</div>
        <div className="mt-2 flex gap-2">
          <span className="w-6 h-6 shrink-0 rounded-md bg-lm-accent flex items-center justify-center"><span className="w-2 h-2 rounded-full bg-lm-pop" /></span>
          <div className="min-w-0">
            <div className="text-[12px]"><b className="font-semibold">Lumni</b> <span className="text-lm-ink3">2:31 PM</span></div>
            <div className="text-[12.5px] leading-snug">Stripe refund <b>$1,200</b> · Order #5530 is over your $500 rule.</div>
          </div>
        </div>
        <div className="mt-3 flex gap-2 pl-8">
          <motion.span
            animate={approved ? { scale: [1, 0.92, 1] } : {}}
            transition={{ duration: 0.25 }}
            className={`rounded-md px-2.5 py-1 text-[12px] font-semibold transition-colors ${approved ? 'bg-lm-allow text-white' : 'bg-lm-ink text-white'}`}
          >
            {approved ? 'Approved ✓' : 'Approve'}
          </motion.span>
          <span className="rounded-md border border-lm-line px-2.5 py-1 text-[12px] font-medium">Reject</span>
        </div>
      </div>
    </div>
  );
}

/* 5. "Done" is checked in the app */
function Proof() {
  const [ref, k] = useCycle(4, 1300);
  return (
    <div ref={ref} className="h-full flex items-center justify-center px-5">
      <div className="w-full max-w-[280px] space-y-2">
        <motion.div animate={{ opacity: k >= 0 ? 1 : 0 }} className="rounded-xl border border-lm-line bg-white px-3 py-2 text-[12.5px] shadow-sm">
          <span className="text-lm-ink3">Agent says:</span> “Invoice #9021 posted ✓”
        </motion.div>
        <motion.div animate={{ opacity: k >= 1 ? 1 : 0.2, y: k >= 1 ? 0 : 4 }} transition={{ duration: 0.35, ease }} className="rounded-xl border border-lm-line bg-white px-3 py-2 text-[12.5px] shadow-sm">
          <span className="text-lm-ink3">NetSuite reads back:</span> <span className="font-mono text-[11.5px] text-lm-bad">no such invoice</span>
        </motion.div>
        <motion.div
          animate={{ opacity: k >= 2 ? 1 : 0, scale: k >= 2 ? 1 : 0.96 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="rounded-xl bg-lm-badbg/70 px-3 py-2 text-[12.5px] font-medium text-lm-bad"
        >
          Half-finished ERP write · flagged as an incident
        </motion.div>
      </div>
    </div>
  );
}

export function Bento() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
      <Card i={0} className="md:col-span-4" title="Stops the repeats" text="Retries and second agents reach for the same refund. The first goes through; the copy never reaches Stripe.">
        <Repeats />
      </Card>
      <Card i={1} className="md:col-span-2" title="Makes it re-read" text="Data changed after the agent looked. It reads again before it writes.">
        <Reread />
      </Card>
      <Card i={0} className="md:col-span-2" title="People go first" text="A rep is in the ticket. The agent waits, then goes on the fresh version.">
        <PeopleFirst />
      </Card>
      <Card i={1} className="md:col-span-2" title="Approvals in Slack" text="Risky actions wait for a yes, with what you need to decide.">
        <Approvals />
      </Card>
      <Card i={2} className="md:col-span-2" title="Read-back, not trust" text="“Done” is checked in the app itself. Half-finished work becomes an incident.">
        <Proof />
      </Card>
    </div>
  );
}
