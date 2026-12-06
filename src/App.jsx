import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Home, PieChart, FolderKanban, Building2, Receipt, Users, CalendarClock, MessageSquare,
  Image, Activity, Settings, Bell, ChevronLeft, Menu, MoreHorizontal, CheckCircle2,
} from 'lucide-react';
import { ease } from './ui.jsx';
import { Dashboard, Analytics, Clients, Projects, Invoices, Soon } from './pages.jsx';

const NAV = [
  { group: 'Main', items: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: PieChart },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
  ] },
  { group: 'Business', items: [
    { id: 'clients', label: 'Clients', icon: Building2 },
    { id: 'invoices', label: 'Invoices', icon: Receipt, badge: 3 },
  ] },
  { group: 'Team', items: [
    { id: 'team', label: 'Team', icon: Users },
    { id: 'schedule', label: 'Schedule', icon: CalendarClock },
    { id: 'inbox', label: 'Inbox', icon: MessageSquare, badge: 8, amber: true },
  ] },
  { group: 'Workspace', items: [
    { id: 'media', label: 'Media', icon: Image },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'preferences', label: 'Settings', icon: Settings },
  ] },
];
const ALL = NAV.flatMap((g) => g.items);
const valid = (h) => (ALL.some((i) => i.id === h) ? h : 'dashboard');

function Logo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19 L11 5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M11 19 L17 5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" opacity=".55" />
      <circle cx="19" cy="18" r="2" fill="currentColor" />
    </svg>
  );
}

const sideV = { hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.15 } } };
const sideItem = { hidden: { opacity: 0, x: -14, filter: 'blur(6px)' }, show: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease }, transitionEnd: { filter: 'none' } } };

function Sidebar({ page, go, open, ready }) {
  return (
    <motion.aside className={`side ${open ? 'open' : ''}`} aria-label="Main navigation"
      initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ duration: 0.8, ease }}>
      <motion.div variants={sideV} initial="hidden" animate={ready ? 'show' : 'hidden'} style={{ display: 'contents' }}>
        <motion.div className="brand" variants={sideItem}>
          <span className="brand-logo"><Logo /></span>
          <div><b>Code XR</b><small>Studio workspace</small></div>
          <button className="collapse" aria-label="Collapse sidebar"><ChevronLeft size={15} /></button>
        </motion.div>
        <motion.label className="search" variants={sideItem}>
          <span className="orb" />
          <input placeholder="Ask or search…" aria-label="Ask or search" />
          <span className="kbd">⌘K</span>
        </motion.label>
        {NAV.map((g) => (
          <div key={g.group}>
            <motion.div className="group-label" variants={sideItem}>{g.group}</motion.div>
            {g.items.map((it) => {
              const Icon = it.icon, on = page === it.id;
              return (
                <motion.button key={it.id} variants={sideItem} className={`nav-item ${on ? 'on' : ''}`} onClick={() => go(it.id)} aria-current={on ? 'page' : undefined} whileTap={{ scale: 0.97 }}>
                  {on && <motion.span className="pill" layoutId="navpill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <Icon />
                  <span>{it.label}</span>
                  {it.badge && <span className={`badge ${it.amber ? 'amber' : ''}`}>{it.badge}</span>}
                </motion.button>
              );
            })}
          </div>
        ))}
        <div className="side-foot">
          <motion.button className="nav-item" variants={sideItem}><Bell /><span>Notifications</span><span className="badge">2</span></motion.button>
          <motion.div className="me" variants={sideItem}>
            <span className="ava" style={{ position: 'static', background: '#c2557a', width: 32, height: 32 }}>CX</span>
            <div style={{ flex: 1 }}><b>Code XR</b><small>hello@codexr.studio</small></div>
            <MoreHorizontal size={16} />
          </motion.div>
        </div>
      </motion.div>
    </motion.aside>
  );
}

function Intro({ phase }) {
  return (
    <div className="intro" aria-hidden="true">
      <AnimatePresence>
        {phase === 'logo' && (
          <motion.div className="intro-mark" initial={{ opacity: 0, scale: 0.85, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.15, filter: 'blur(10px)' }} transition={{ duration: 0.8, ease }}>
            <Logo size={46} />
            <motion.span className="intro-word" initial={{ letterSpacing: '0.9em', opacity: 0 }} animate={{ letterSpacing: '0.5em', opacity: 1 }} transition={{ duration: 1.1, delay: 0.2, ease }}>CODE XR</motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const reduce = useReducedMotion();
  const [page, setPage] = useState(() => valid(location.hash.slice(1)));
  const [phase, setPhase] = useState(reduce ? 'done' : 'logo');
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    if (phase !== 'logo') return;
    const t = setTimeout(() => setPhase('reveal'), 1500);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    const on = () => setPage(valid(location.hash.slice(1)));
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);

  const go = useCallback((id) => {
    setOpen(false);
    if (id === page) return;
    setPage(id);
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* sandboxed */ }
    document.querySelector('.main')?.scrollTo({ top: 0 });
  }, [page]);

  const toast = useCallback((m) => {
    setMsg({ m, k: Date.now() });
  }, []);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2600);
    return () => clearTimeout(t);
  }, [msg]);

  const ready = phase !== 'logo';
  const item = ALL.find((i) => i.id === page);
  const props = { toast, go };
  const view = {
    dashboard: <Dashboard {...props} />,
    analytics: <Analytics {...props} />,
    clients: <Clients {...props} />,
    projects: <Projects {...props} />,
    invoices: <Invoices {...props} />,
  }[page] || <Soon title={item.label} go={go} />;

  return (
    <>
      {phase !== 'done' && <Intro phase={phase} />}
      <motion.div
        className={`reveal ${phase === 'done' ? 'done' : ''}`}
        initial={{ '--r': reduce ? '160vmax' : '0vmax' }}
        animate={{ '--r': ready ? '160vmax' : '0vmax' }}
        transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
        onAnimationComplete={() => ready && setPhase('done')}
      >
        <div className="scene"><i className="blob a" /><i className="blob b" /><i className="blob c" /><i className="grain" /></div>
        <div className="shell">
          <Sidebar page={page} go={go} open={open} ready={ready} />
          <AnimatePresence>{open && <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />}</AnimatePresence>
          <main className="main">
            <div className="topbar glass">
              <button className="icon-btn" style={{ marginLeft: 0 }} onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
              <b>Code XR</b>
            </div>
            {ready && (
              <AnimatePresence mode="wait">
                <motion.div key={page}>{view}</motion.div>
              </AnimatePresence>
            )}
          </main>
        </div>
      </motion.div>
      <AnimatePresence>
        {msg && (
          <motion.div key={msg.k} className="toast" role="status" initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} transition={{ type: 'spring', stiffness: 380, damping: 28 }}>
            <CheckCircle2 /> {msg.m}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
