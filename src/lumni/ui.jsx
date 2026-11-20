import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { DEMO_URL } from '../lib/links';

// The template's building blocks: a framed column with dashed rails and corner
// marks, mono eyebrows, tight headlines, handwritten notes, quiet motion.

export const ease = [0.22, 1, 0.36, 1];

/** Fade up out of a slight blur, once, as it scrolls in. */
export const rise = (i = 0, y = 18) => ({
  initial: { opacity: 0, y, filter: 'blur(6px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: 0.75, ease, delay: i * 0.07 },
});

export const CALL_LABEL = 'Book a 15-min Hardening Call';

function Corner({ className }) {
  return <span aria-hidden className={`absolute z-10 w-[7px] h-[7px] bg-lm-ink ${className}`} />;
}

/** One band of the page: dashed rails left and right, a dashed rule on top, corner marks. */
export function Section({ id, children, className = '', inner = 'py-20 sm:py-28', rule = true }) {
  return (
    <section id={id} className={`relative scroll-mt-16 ${className}`}>
      <div className="relative mx-auto max-w-[1320px] bg-[#fbfbfd] sm:border-x border-dashed border-lm-line2">
        {rule && (
          <>
            <motion.div
              aria-hidden
              className="absolute inset-x-0 top-0 border-t border-dashed border-lm-line2 origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease }}
            />
            <Corner className="hidden sm:block -left-[4px] -top-[3.5px]" />
            <Corner className="hidden sm:block -right-[4px] -top-[3.5px]" />
          </>
        )}
        <div className={`px-5 sm:px-10 lg:px-14 ${inner}`}>{children}</div>
      </div>
    </section>
  );
}

/** "— Label", with the dash drawing itself in. */
export function Eyebrow({ children, className = '' }) {
  return (
    <div className={`flex items-center gap-2 font-mono text-[12.5px] text-lm-ink3 ${className}`}>
      <motion.span
        aria-hidden
        className="h-px w-4 bg-lm-ink3 origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease, delay: 0.1 }}
      />
      {children}
    </div>
  );
}

export function Title({ children, className = '' }) {
  return (
    <h2 className={`text-[34px] sm:text-[48px] font-medium tracking-[-0.045em] leading-[1.04] text-lm-ink ${className}`}>
      {children}
    </h2>
  );
}

export function Heading({ kicker, title, lead, className = '', center }) {
  return (
    <motion.div {...rise()} className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {kicker && <Eyebrow className={`mb-5 ${center ? 'justify-center' : ''}`}>{kicker}</Eyebrow>}
      <Title>{title}</Title>
      {lead && <p className={`mt-5 text-[17px] text-lm-ink2 leading-relaxed max-w-xl ${center ? 'mx-auto' : ''}`}>{lead}</p>}
    </motion.div>
  );
}

const ARROWS = {
  // A loose hand-drawn curve, ending in an arrowhead.
  'down-right': { d: 'M6 8 C 30 4, 58 14, 66 40', head: 'M56 34 L66 41 L69 29', w: 76, h: 48 },
  'down-left': { d: 'M70 6 C 52 6, 26 14, 16 40', head: 'M12 28 L15 41 L26 36', w: 76, h: 48 },
  down: { d: 'M10 4 C 26 12, 30 24, 26 42', head: 'M18 34 L26 43 L32 33', w: 44, h: 48 },
};

/** A handwritten aside with an arrow that draws itself. */
export function Note({ children, arrow = 'down-right', className = '', delay = 0.4, arrowClass = '' }) {
  const a = ARROWS[arrow];
  const draw = {
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
  };
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none select-none font-hand text-[21px] leading-[1.05] text-lm-ink2 ${className}`}
      initial={{ opacity: 0, y: 6, rotate: -6 }}
      whileInView={{ opacity: 1, y: 0, rotate: -6 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease, delay }}
    >
      <div>{children}</div>
      <svg width={a.w} height={a.h} viewBox={`0 0 ${a.w} ${a.h}`} fill="none" className={`mt-1 ${arrowClass}`}>
        <motion.path d={a.d} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...draw} transition={{ duration: 0.8, ease, delay: delay + 0.3 }} />
        <motion.path d={a.head} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...draw} transition={{ duration: 0.3, delay: delay + 1 }} />
      </svg>
    </motion.div>
  );
}

const btn = 'group inline-flex items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-[15px] font-medium transition-all duration-200';

export function Primary({ children, href = DEMO_URL, className = '', ...rest }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`${btn} bg-lm-accent text-white shadow-[inset_0_1px_0_rgba(255,255,255,.22),0_1px_2px_rgba(20,10,80,.25),0_8px_20px_-8px_rgba(91,75,245,.6)] hover:bg-[#4c3de0] active:translate-y-px ${className}`}
      {...rest}
    >
      {children}
      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}

export function Secondary({ children, href, className = '', icon = true, ...rest }) {
  const external = href?.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`${btn} bg-white text-lm-ink border border-lm-line2 shadow-[0_1px_2px_rgba(0,0,0,.04)] hover:border-lm-ink3 ${className}`}
      {...rest}
    >
      {children}
      {icon && <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />}
    </a>
  );
}

export function CopyCommand({ command, className = '' }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* still selectable */ }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`group inline-flex items-center gap-3 rounded-[10px] border border-lm-line2 bg-white pl-3.5 pr-2 py-2 font-mono text-[13px] text-lm-ink shadow-[0_1px_2px_rgba(0,0,0,.04)] hover:border-lm-ink3 transition-colors ${className}`}
    >
      <span><span className="text-lm-ink3">$</span> {command}</span>
      <span className="inline-flex items-center gap-1 rounded-md bg-lm-wash px-1.5 py-1 text-[11px] text-lm-ink2 group-hover:text-lm-ink">
        {copied ? <Check className="w-3.5 h-3.5 text-lm-allow" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? 'Copied' : 'Copy'}
      </span>
    </button>
  );
}

/** A step counter that cycles while the element is on screen: 0, 1, … n-1, 0, … */
export function useCycle(n, ms) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-40px' });
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(id);
  }, [inView, n, ms]);
  return [ref, i];
}

/** Counts up to `to` once it scrolls into view. */
export function CountUp({ to, prefix = '', suffix = '', duration = 1.4, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView) return undefined;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / (duration * 1000));
      setV(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref} className={`tabular-nums ${className}`}>{prefix}{v.toLocaleString('en-US')}{suffix}</span>;
}
