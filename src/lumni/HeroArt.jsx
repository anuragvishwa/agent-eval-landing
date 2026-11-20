import { MotionConfig, motion, useTime, useTransform } from 'framer-motion';
import { ease } from './ui';

// The hero's isometric picture: your agent's action, the little indigo block
// that is Lumni, and the systems that hold your money. One request passes and
// lands; its repeat bounces off Lumni and never reaches Stripe.

const C30 = 0.866;
const P = (x, y, z) => [(x - y) * C30, (x + y) * 0.5 - z];
const pts = (...p) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');

function box(x0, x1, y0, y1, z0, z1) {
  return {
    top: pts(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)),
    side: pts(P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)),
    end: pts(P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)),
  };
}

// Back to front along x: agent, Lumni, then the systems in front of it.
const A = box(0, 176, 0, 64, 0, 64);
const B = box(184, 250, -5, 69, -5, 69);
const Cb = box(258, 440, 0, 64, 0, 64);

// Text laid on a block's top face, running along its length.
const onTop = (x, y, z) => {
  const [sx, sy] = P(x, y, z);
  return `matrix(${C30} 0.5 -${C30} 0.5 ${sx.toFixed(1)} ${sy.toFixed(1)})`;
};

const slide = (dx, delay) => ({
  initial: { x: dx * C30, y: dx * 0.5, opacity: 0 },
  animate: { x: 0, y: 0, opacity: 1 },
  transition: { duration: 1.1, ease, delay },
});

/* ---------- one continuous clock drives every moving part ---------- */

const START = 1.8; // seconds, after the blocks have settled
const PERIOD = 5.4;
const clamp = (v) => Math.max(0, Math.min(1, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (k) => k * k * (3 - 2 * k);
const outCubic = (k) => 1 - (1 - k) ** 3;
// 0 outside [a, b], fading in and out over `f` seconds at each end.
const fade = (p, a, b, f = 0.18) => (p < a || p > b ? 0 : Math.min(seg(p, a, a + f), 1 - seg(p, b - f, b)));
// Rises to 1 at `peak`, back to 0 by `b`.
const bump = (p, a, peak, b) => (p < a || p > b ? 0 : p < peak ? smooth(seg(p, a, peak)) : 1 - smooth(seg(p, peak, b)));

const LANE_Y = 14; // the packets' lane on the top faces, clear of the labels
const lane = (x) => P(x, LANE_Y, 64);

const SCENE = {
  // the first refund: across the agent, through Lumni, onto the systems
  passA: (p) => [10 + 164 * seg(p, 0, 1.3), fade(p, 0, 1.3)],
  passC: (p) => [262 + 166 * seg(p, 1.7, 2.9), fade(p, 1.7, 2.9)],
  // its repeat: across the agent, bounces off Lumni
  repeat: (p) => {
    const x = p < 3.6 ? 10 + 164 * seg(p, 2.5, 3.6) : 174 - 26 * outCubic(seg(p, 3.6, 4.1));
    return [x, Math.min(fade(p, 2.5, 4.4, 0.18), 1)];
  },
  glowPass: (p) => 0.75 * bump(p, 1.15, 1.45, 1.85),
  glowStop: (p) => 0.55 * bump(p, 3.45, 3.62, 4.2),
  stamp: (p) => fade(p, 3.62, 5.1, 0.22),
};

function usePhase() {
  const time = useTime();
  return useTransform(time, (ms) => {
    const s = ms / 1000 - START;
    return s < 0 ? -1 : s % PERIOD;
  });
}

function Packet({ phase, path, solid }) {
  const cx = useTransform(phase, (p) => lane(path(p)[0])[0]);
  const cy = useTransform(phase, (p) => lane(path(p)[0])[1]);
  const opacity = useTransform(phase, (p) => path(p)[1]);
  return (
    <motion.circle
      r="5.5"
      style={{ cx, cy, opacity }}
      fill={solid ? '#5b4bf5' : '#ffffff'}
      stroke={solid ? '#ffffff' : '#5b4bf5'}
      strokeWidth="2"
    />
  );
}

function Moving({ phase, layer }) {
  const glowPass = useTransform(phase, SCENE.glowPass);
  const glowStop = useTransform(phase, SCENE.glowStop);
  if (layer === 'agent') {
    return (
      <>
        <Packet phase={phase} path={SCENE.passA} solid />
        <Packet phase={phase} path={SCENE.repeat} />
      </>
    );
  }
  if (layer === 'lumni') {
    return (
      <>
        <motion.polygon points={B.top} fill="#d9d4ff" style={{ opacity: glowPass }} />
        <motion.polygon points={B.top} fill="#d4f56a" style={{ opacity: glowStop }} />
      </>
    );
  }
  return <Packet phase={phase} path={SCENE.passC} solid />;
}

function Stamp({ phase }) {
  const opacity = useTransform(phase, SCENE.stamp);
  const y = useTransform(phase, (p) => 4 * (1 - smooth(seg(p, 3.62, 3.9))));
  const [sx, sy] = P(196, 8, 92);
  return (
    <motion.g style={{ opacity, y }}>
      <rect x={sx - 8} y={sy - 30} width="132" height="24" rx="6" fill="#0d0e14" />
      <text x={sx + 4} y={sy - 14} className="font-mono" fontSize="11" fill="#d4f56a">repeat · stopped</text>
    </motion.g>
  );
}

export function HeroArt() {
  // Small dots on a loop, no large movement: it plays even with Reduce Motion on.
  const phase = usePhase();
  const live = true;
  const still = lane(380);

  return (
    <MotionConfig reducedMotion="never">
    <svg viewBox="-110 -120 560 400" className="w-full h-auto overflow-visible" role="img" aria-label="An agent's refund passes through Lumni once; its repeat is stopped before it reaches Stripe">
      <defs>
        <linearGradient id="ha-indigo-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b80ff" />
          <stop offset="1" stopColor="#6a5cff" />
        </linearGradient>
        <filter id="ha-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>

      {/* soft shadow on the floor */}
      <motion.polygon
        points={pts(P(-10, 70, 0), P(450, 70, 0), P(450, 120, 0), P(-10, 120, 0))}
        fill="#3b2f9a" filter="url(#ha-blur)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.12 }} transition={{ duration: 1.2, delay: 0.6 }}
      />

      {/* your agent, and the requests leaving it */}
      <motion.g {...slide(-70, 0.25)}>
        <polygon points={A.side} fill="#f6f6f9" stroke="#1a1a22" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={A.top} fill="#ffffff" stroke="#1a1a22" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={A.end} fill="#ececf2" stroke="#1a1a22" strokeWidth="1.2" strokeLinejoin="round" />
        <text transform={onTop(18, 44, 64)} className="font-mono" fontSize="13" fill="#3a3d48">{'</> agent.refund()'}</text>
        {live && <Moving phase={phase} layer="agent" />}
      </motion.g>

      {/* Lumni: drops in, then breathes */}
      <motion.g initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.75 }}>
        <polygon points={B.side} fill="#5b4bf5" stroke="#2a1fa8" strokeWidth="1.2" strokeLinejoin="round" />
        {[198, 210, 222, 234].map((x) => {
          const [a, b] = [P(x, 69, 62), P(x, 69, 2)];
          return <line key={x} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#8d82ff" strokeWidth="1.4" />;
        })}
        <polygon points={B.top} fill="url(#ha-indigo-top)" stroke="#2a1fa8" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={B.end} fill="#4436d6" stroke="#2a1fa8" strokeWidth="1.2" strokeLinejoin="round" />
        {live && <Moving phase={phase} layer="lumni" />}
      </motion.g>

      {/* the systems that move money, in front of Lumni */}
      <motion.g {...slide(80, 0.35)}>
        <polygon points={Cb.side} fill="#1d1d24" stroke="#0d0e14" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={Cb.top} fill="#3a3a44" stroke="#0d0e14" strokeWidth="1.2" strokeLinejoin="round" />
        <polygon points={Cb.end} fill="#111116" stroke="#0d0e14" strokeWidth="1.2" strokeLinejoin="round" />
        <text transform={onTop(272, 44, 64)} className="font-mono" fontSize="12" fill="#f2f2f6">stripe · shopify · erp</text>
        {live ? <Moving phase={phase} layer="systems" /> : <circle cx={still[0]} cy={still[1]} r="5.5" fill="#5b4bf5" stroke="#fff" strokeWidth="2" />}
      </motion.g>

      {live && <Stamp phase={phase} />}
    </svg>
    </MotionConfig>
  );
}
