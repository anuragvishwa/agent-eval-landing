import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { APP_URL } from '../lib/links';
import { Eyebrow, Section, Title, rise } from './ui';

// The whole console, live, in demo mode: it opens on Today and every screen
// is a click away in its own top bar. It's laid out at its real width (1440)
// and scaled to fit, and only loads as it comes near the screen. In a frame,
// the console stays on made-up data and hides the way to a real workspace.

const W = 1440;
// Always the deployed console. It only allows lumniverse.com to frame it, so
// on localhost the frame is refused; "Open full screen" still works there.
const ORIGIN = APP_URL;
const START = `${ORIGIN}/today?data=mock&volume=mid`;

export function LiveDemo() {
  const box = useRef(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(760);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const fit = () => {
      const k = el.clientWidth / W;
      setScale(k);
      setHeight(el.clientHeight / k);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '500px' });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <Section id="demo">
      <div className="flex flex-wrap items-end gap-6 mb-10 sm:mb-12">
        <motion.div {...rise()} className="max-w-2xl">
          <Eyebrow className="mb-5">Live demo</Eyebrow>
          <Title>The real console. Click anything.</Title>
          <p className="mt-5 text-[17px] text-lm-ink2 leading-relaxed">A sample company’s day with Lumni, every screen live. Nothing here touches a real account.</p>
        </motion.div>
        <a href={`${ORIGIN}/today?data=mock`} target="_blank" rel="noopener" className="ml-auto inline-flex items-center gap-1.5 text-[15px] font-medium text-lm-ink2 hover:text-lm-ink">
          Open full screen <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
      <motion.div {...rise(1, 28)}>
        <div className="rounded-2xl border border-lm-line bg-[#fafafc] p-2 sm:p-3 shadow-[0_40px_80px_-50px_rgba(40,30,120,.5)]">
          <div className="rounded-xl overflow-hidden bg-white ring-1 ring-black/5">
            <div className="h-10 flex items-center gap-2 px-4 border-b border-lm-line bg-white">
              <i className="w-2.5 h-2.5 rounded-full bg-lm-line2" /><i className="w-2.5 h-2.5 rounded-full bg-lm-line2" /><i className="w-2.5 h-2.5 rounded-full bg-lm-line2" />
              <span className="mx-auto font-mono text-[12px] text-lm-ink3">app.lumniverse.com/today</span>
              <span className="font-mono text-[11px] text-lm-accent bg-lm-soft px-2 py-0.5 rounded">demo</span>
            </div>
            <div ref={box} className="relative h-[420px] sm:h-[620px] lg:h-[720px] overflow-hidden bg-[#f4f4f7]">
              {near && (
                <iframe
                  title="Lumni console, live demo"
                  src={START}
                  onLoad={() => setLoaded(true)}
                  className="absolute left-0 top-0 border-0 origin-top-left"
                  style={{ width: W, height, transform: `scale(${scale})` }}
                />
              )}
              <div className={`absolute inset-0 grid place-content-center justify-items-center gap-3 text-sm text-lm-ink2 bg-[#f4f4f7] transition-opacity duration-500 ${loaded ? 'opacity-0 pointer-events-none' : ''}`}>
                <span className="w-6 h-6 rounded-full border-2 border-lm-line border-t-lm-accent animate-spin" />
                Loading the live demo…
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
