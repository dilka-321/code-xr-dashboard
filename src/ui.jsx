import React, { useEffect, useState } from 'react';
import { motion, animate, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const ease = [0.22, 1, 0.36, 1];

// Page: children stagger in from a soft blur, page blurs out on exit.
export const pageV = {
  hidden: { opacity: 1 },
  show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  exit: { opacity: 0, scale: 0.985, filter: 'blur(10px)', transition: { duration: 0.28, ease } },
};
export const itemV = {
  hidden: { opacity: 0, y: 26, scale: 0.97, filter: 'blur(14px)' },
  show: {
    opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
    transition: { duration: 0.75, ease },
    transitionEnd: { filter: 'none' },
  },
};

export function Page({ children }) {
  return (
    <motion.div variants={pageV} initial="hidden" animate="show" exit="exit">
      {children}
    </motion.div>
  );
}

export const Item = ({ as = 'div', className = '', children, hover = true, ...rest }) => {
  const C = motion[as];
  return (
    <C variants={itemV} whileHover={hover ? { y: -5, transition: { type: 'spring', stiffness: 300, damping: 22 } } : undefined} className={className} {...rest}>
      {children}
    </C>
  );
};

export function Head({ title, sub, children }) {
  return (
    <motion.div className="head" variants={itemV}>
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children && <div className="actions">{children}</div>}
    </motion.div>
  );
}

// Odometer: every digit is a rolling strip, like the figures in the video.
export function Odometer({ value, delay = 0 }) {
  const reduce = useReducedMotion();
  const chars = String(value).split('');
  let d = 0;
  return (
    <span className="odo tnum" aria-label={value}>
      {chars.map((ch, idx) => {
        if (!/\d/.test(ch)) return <span key={idx} aria-hidden="true">{ch}</span>;
        const n = Number(ch);
        const k = d++;
        return (
          <span key={idx} className="odo-col" aria-hidden="true">
            <motion.span
              className="odo-strip"
              initial={{ y: '0%' }}
              animate={{ y: `${-(n + 10) * 5}%` }}
              transition={reduce ? { duration: 0 } : { duration: 1.6 + k * 0.12, delay: delay + k * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              {Array.from({ length: 20 }, (_, i) => <span key={i}>{i % 10}</span>)}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

export function CountUp({ to, delay = 0, duration = 1.8, suffix = '' }) {
  const [v, setV] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { setV(to); return; }
    const c = animate(0, to, { duration, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(x) });
    return () => c.stop();
  }, [to]);
  return <>{String(Math.round(v)).padStart(2, '0')}{suffix}</>;
}

export function Delta({ v }) {
  const up = v >= 0;
  return (
    <span className={`delta ${up ? 'up' : 'down'}`}>
      {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
      {Math.abs(v)}%
    </span>
  );
}

export function Spark({ data, color, delay = 0.4 }) {
  const W = 64, H = 28, max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((y, i) => [(i / (data.length - 1)) * W, H - ((y - min) / (max - min || 1)) * (H - 4) - 2]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <motion.path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay, ease }} />
    </svg>
  );
}

export function Seg({ options, value, onChange, id }) {
  return (
    <div className="seg" role="tablist">
      {options.map((o) => (
        <button key={o.v} role="tab" aria-selected={value === o.v} className={value === o.v ? 'on' : ''} onClick={() => onChange(o.v)}>
          {value === o.v && <motion.i className="seg-pill" layoutId={`seg-${id}`} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

export const money = (n) => '$' + n.toLocaleString('en-US');
