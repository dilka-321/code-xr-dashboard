import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase, Check, DollarSign, Clock, CalendarDays, MapPin, ArrowUpRight, Plus, Download,
  Search, History, UserPlus, FileText, Sparkles,
} from 'lucide-react';
import { Page, Item, Head, Odometer, CountUp, Delta, Spark, Seg, ease, itemV, money } from './ui.jsx';
import { dashStats, analyticsStats, events, team, months, clients, share, projects, invoices } from './data.js';

const icons = { Briefcase, Check, DollarSign, Clock };

function StatCard({ s, i }) {
  const Icon = icons[s.icon];
  const color = s.wine ? '#fff' : s.delta >= 0 ? '#1f8a5b' : '#c2334a';
  return (
    <Item className={`glass stat ${s.wine ? 'wine' : ''}`}>
      <div className="stat-top">
        <span className="stat-ic"><Icon /></span>
        <Delta v={s.delta} />
      </div>
      <div className="stat-val"><Odometer value={s.value} delay={0.25 + i * 0.08} /></div>
      <div className="stat-foot">
        <div>
          <b>{s.label}</b>
          <small>{s.sub}</small>
        </div>
        <Spark data={s.spark} color={color} delay={0.5 + i * 0.1} />
      </div>
    </Item>
  );
}

/* ---------------- Dashboard ---------------- */
function SprintRing({ pct = 64 }) {
  const r = 80, C = 2 * Math.PI * r;
  return (
    <div className="ring-wrap">
      <svg viewBox="0 0 190 190" aria-hidden="true">
        <circle cx="95" cy="95" r={r} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="9" />
        <motion.circle cx="95" cy="95" r={r} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round"
          strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - pct / 100) }}
          transition={{ duration: 2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }} />
      </svg>
      <motion.div className="orbit" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
        {team.slice(0, 3).map((t, i) => {
          const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
          return (
            <motion.span key={t.i} className="ava" style={{ background: t.c, left: `calc(50% + ${Math.cos(a) * 50}% - 15px)`, top: `calc(50% + ${Math.sin(a) * 50}% - 15px)` }}
              initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1, rotate: -360 }}
              transition={{ scale: { delay: 1 + i * 0.15, type: 'spring', stiffness: 260, damping: 16 }, opacity: { delay: 1 + i * 0.15 }, rotate: { duration: 40, repeat: Infinity, ease: 'linear' } }}>
              {t.i}
            </motion.span>
          );
        })}
      </motion.div>
      <div className="ring-center">
        <b className="tnum"><CountUp to={pct} delay={0.5} duration={2} suffix="%" /></b>
        <small>shipped</small>
      </div>
    </div>
  );
}

function weekOf(today) {
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay());
  return Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
}

function CalendarCard() {
  const today = new Date();
  const week = weekOf(today);
  const [sel, setSel] = useState(today.getDay());
  const dayName = week[sel].toLocaleDateString('en-US', { weekday: 'long' });
  const sub = week[sel].toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const evs = sel === today.getDay() ? events : events.slice(0, sel % 3);
  return (
    <Item className="glass card">
      <div className="cal-top">
        <span className="cal-day tnum">{String(week[sel].getDate()).padStart(2, '0')}</span>
        <div>
          <h3>{dayName}</h3>
          <p className="sub">{sub} · {evs.length} {evs.length === 1 ? 'event' : 'events'}</p>
        </div>
        <button className="icon-btn" aria-label="Open calendar"><CalendarDays /></button>
      </div>
      <div className="week">
        {week.map((d, i) => (
          <button key={i} className={`wd ${i === sel ? 'on' : ''}`} onClick={() => setSel(i)} aria-pressed={i === sel}>
            {i === sel && <motion.i className="sel" layoutId="daysel" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span><small>{'SMTWTFS'[i]}</small>{d.getDate()}</span>
          </button>
        ))}
      </div>
      <div className="events">
        <AnimatePresence mode="popLayout" initial={false}>
          {evs.length === 0 && (
            <motion.p key="none" className="sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Nothing booked. A good day for deep work.</motion.p>
          )}
          {evs.map((e, i) => (
            <motion.div key={e.title} className="ev" layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0, transition: { delay: 0.6 + i * 0.1, ease } }} exit={{ opacity: 0, x: -20 }}>
              <time>{e.t}</time>
              <i style={{ background: e.color }} />
              <div><b>{e.title}</b><small><MapPin size={10} /> {e.where}</small></div>
              {e.tag ? <span className="tag">{e.tag}</span> : <span />}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Item>
  );
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export function Dashboard({ toast, go }) {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  return (
    <Page>
      <Head title={`${greeting()}, Code XR`} sub={`${date} · 9 things need your attention`}>
        <button className="btn soft" onClick={() => go('activity')}><History /> Activity log</button>
        <button className="btn dark" onClick={() => toast('Invite link copied for your next teammate')}><UserPlus /> Invite a member</button>
      </Head>
      <div className="grid g-hero">
        <Item className="glass hero" hover={false}>
          <div>
            <span className="chip"><span className="dot" /> Sprint 25 · 4 teammates online</span>
            <h2>A <span className="serif">big</span> week ahead for the studio</h2>
            <p>64% of the sprint is shipped and two launches are ready to go live.</p>
            <div className="minis">
              <div className="mini"><b className="tnum"><Odometer value="2" delay={0.6} /></b><small>projects to launch</small></div>
              <div className="mini"><b className="tnum"><Odometer value="12" delay={0.7} /></b><small>due this week</small></div>
              <div className="mini"><b className="tnum"><Odometer value="94%" delay={0.8} /></b><small>on time</small></div>
            </div>
            <div className="actions">
              <button className="btn white" onClick={() => go('projects')}>View sprint <ArrowUpRight /></button>
              <button className="btn ghost" onClick={() => toast('Invite sent to the sprint channel')}><Plus /> Add member</button>
            </div>
          </div>
          <SprintRing pct={64} />
        </Item>
        <CalendarCard />
      </div>
      <div className="grid g-stats" style={{ marginTop: 16 }}>
        {dashStats.map((s, i) => <StatCard key={s.key} s={s} i={i} />)}
      </div>
    </Page>
  );
}

/* ---------------- Analytics ---------------- */
function RevenueChart({ toast }) {
  const [range, setRange] = useState(6);
  const [hover, setHover] = useState(null);
  const data = months.slice(-range);
  const paid = data.reduce((a, d) => a + d.profit + d.cost, 0);
  const profit = data.reduce((a, d) => a + d.profit, 0);
  const max = Math.max(...data.map((d) => d.profit + d.cost));
  const top = Math.ceil(max / 15) * 15;
  const ticks = [0, 1, 2, 3, 4].map((i) => (top / 4) * i);
  return (
    <Item className="glass card" hover={false} style={{ marginTop: 16 }}>
      <div className="chart-head">
        <div>
          <h3>Revenue</h3>
          <p className="sub">${paid}K paid and ${profit}K profit in the last {range} months</p>
          <div className="legend"><span><i style={{ background: '#a3344c' }} />Profit</span><span><i style={{ background: '#1d0f0e' }} />Cost</span></div>
        </div>
        <div className="actions">
          <Seg id="range" value={range} onChange={setRange} options={[{ v: 3, label: '3 months' }, { v: 6, label: '6 months' }, { v: 12, label: '12 months' }]} />
          <button className="btn dark" onClick={() => toast('Draft invoice INV-1049 created')}><Plus /> New invoice</button>
        </div>
      </div>
      <div className="plot">
        <div className="yaxis">{ticks.map((t) => <span key={t} style={{ bottom: `${(t / top) * 100}%` }}>{t ? `${t}K` : '0'}</span>)}</div>
        <div className="bars" onMouseLeave={() => setHover(null)}>
          {ticks.slice(1).map((t) => <i key={t} className="gridline" style={{ bottom: `${(t / top) * 100}%` }} />)}
          {data.map((d, i) => (
            <div key={`${range}-${d.m}`} className="bar" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={0} aria-label={`${d.m}: profit $${d.profit}K, cost $${d.cost}K`}>
              <AnimatePresence>
                {hover === i && (
                  <motion.div className="tip" style={{ bottom: `calc(${((d.profit + d.cost) / top) * 100}% + 14px)` }} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}>
                    <b>{d.m}</b>Profit ${d.profit}K · Cost ${d.cost}K
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.div className="profit" style={{ height: `${(d.profit / top) * 100}%` }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.55 + i * 0.07 }} />
              <motion.div className="cost" style={{ height: `${(d.cost / top) * 100}%` }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.4 + i * 0.07 }} />
              <label>{d.m}</label>
            </div>
          ))}
        </div>
      </div>
      <div style={{ height: 22 }} />
    </Item>
  );
}

export function Analytics({ toast }) {
  return (
    <Page>
      <Head title="Analytics" sub="Revenue, costs, delivery and time, worked out from your projects and invoices">
        <button className="btn dark" onClick={() => toast('Report for the last 6 months is ready')}><Download /> Download report</button>
      </Head>
      <div className="grid g-stats">
        {analyticsStats.map((s, i) => <StatCard key={s.key} s={s} i={i} />)}
      </div>
      <RevenueChart toast={toast} />
    </Page>
  );
}

/* ---------------- Clients ---------------- */
function Donut() {
  const total = share.reduce((a, s) => a + s.v, 0);
  const r = 74, C = 2 * Math.PI * r, gap = 6;
  let acc = 0;
  return (
    <div className="donut">
      <svg viewBox="0 0 190 190" aria-hidden="true">
        <circle cx="95" cy="95" r={r} fill="none" stroke="rgba(35,17,15,.07)" strokeWidth="22" />
        {share.map((s, i) => {
          const len = (s.v / total) * C - gap;
          const off = acc; acc += (s.v / total) * C;
          return (
            <motion.circle key={s.name} cx="95" cy="95" r={r} fill="none" stroke={s.color} strokeWidth="22" strokeLinecap="butt"
              strokeDashoffset={-off} initial={{ strokeDasharray: `0 ${C}` }} animate={{ strokeDasharray: `${len} ${C}` }}
              transition={{ duration: 0.9, delay: 0.5 + i * 0.18, ease }} />
          );
        })}
      </svg>
      <div className="c"><b className="tnum"><Odometer value={`$${total.toFixed(1)}K`} delay={0.4} /></b><small>paid</small></div>
    </div>
  );
}

export function Clients({ toast }) {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const owed = clients.reduce((a, c) => a + c.owed, 0);
  const live = clients.filter((c) => c.status === 'live').length;
  const maxB = Math.max(...clients.map((c) => c.billed));
  const totalB = clients.reduce((a, c) => a + c.billed, 0);
  const list = useMemo(() => clients.filter((c) => {
    if (filter === 'live' && c.status !== 'live') return false;
    if (filter === 'owes' && !c.owed) return false;
    const s = q.trim().toLowerCase();
    return !s || [c.name, c.industry, c.city].some((x) => x.toLowerCase().includes(s));
  }), [filter, q]);
  const label = { over: 'Overdue', live: 'Live work', idle: 'Paused' };
  return (
    <Page>
      <Head title="Clients" sub={`${clients.length} clients · ${live} with live work · ${money(owed)} outstanding`}>
        <Seg id="cf" value={filter} onChange={setFilter} options={[{ v: 'all', label: 'All' }, { v: 'live', label: 'Live work' }, { v: 'owes', label: 'Owes you' }]} />
        <button className="btn dark" onClick={() => toast('New client form opened')}><Plus /> Add client</button>
      </Head>
      <div className="grid g-clients">
        <Item className="glass card" hover={false}>
          <h3>Billed by client</h3>
          <p className="sub">Paid in the last 12 months · ${totalB.toFixed(1)}K in all</p>
          <div className="billed">
            {clients.map((c, i) => (
              <div className="brow" key={c.name}>
                <span className="who"><span className="sq" style={{ background: c.color }}>{c.ini}</span>{c.name}</span>
                <div className="track"><motion.div style={{ background: c.color, width: `${(c.billed / maxB) * 100}%` }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.45 + i * 0.09, ease }} /></div>
                <span className="amt">${c.billed}K</span>
              </div>
            ))}
          </div>
        </Item>
        <Item className="glass card" hover={false}>
          <h3>Share of revenue</h3>
          <p className="sub">Last 6 months · paid, by client</p>
          <Donut />
          <div className="dleg">
            {share.map((s) => <div key={s.name}><i style={{ background: s.color }} />{s.name}<b>${s.v}K</b></div>)}
          </div>
        </Item>
      </div>
      <motion.label className="glass find" variants={itemV}>
        <Search />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search clients, industries, cities…" aria-label="Search clients" />
      </motion.label>
      <motion.div className="grid g-cards" layout>
        <AnimatePresence mode="popLayout">
          {list.map((c, i) => (
            <motion.div key={c.name} layout className="glass ccard"
              initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { delay: 0.5 + i * 0.06, duration: 0.6, ease }, transitionEnd: { filter: 'none' } }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }} whileHover={{ y: -5 }}>
              <div className="row1">
                <span className="cav" style={{ background: `linear-gradient(150deg, ${c.color}, ${c.color}cc)` }}>{c.ini}</span>
                <span className={`status ${c.status}`}>{label[c.status]}</span>
              </div>
              <h4>{c.name}</h4>
              <p>{c.industry} · {c.city}</p>
              <div className="cstats">
                <div><small>Billed</small>{money(c.value)}</div>
                <div className={c.owed ? 'owed' : ''}><small>Owed</small>{money(c.owed)}</div>
                <div><small>Projects</small>{c.projects}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {list.length === 0 && <div className="glass empty" style={{ gridColumn: '1/-1' }}>No clients match “{q}”.</div>}
      </motion.div>
    </Page>
  );
}

/* ---------------- Projects ---------------- */
export function Projects({ toast }) {
  const [f, setF] = useState('all');
  const list = projects.filter((p) => f === 'all' || (f === 'active' ? p.status !== 'done' : p.status === 'done'));
  const tag = { live: ['live', 'In progress'], review: ['over', 'In review'], queued: ['idle', 'Queued'], done: ['live', 'Shipped'] };
  return (
    <Page>
      <Head title="Projects" sub={`${projects.filter((p) => p.status !== 'done').length} active · 2 launching this week`}>
        <Seg id="pf" value={f} onChange={setF} options={[{ v: 'all', label: 'All' }, { v: 'active', label: 'Active' }, { v: 'done', label: 'Shipped' }]} />
        <button className="btn dark" onClick={() => toast('New project created')}><Plus /> New project</button>
      </Head>
      <motion.div className="grid g-cards" layout style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div key={p.name} layout className="glass proj" initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { delay: 0.15 + i * 0.07, duration: 0.6, ease }, transitionEnd: { filter: 'none' } }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }} whileHover={{ y: -5 }}>
              <div className="proj-top"><span className={`status ${tag[p.status][0]}`}>{tag[p.status][1]}</span><small className="sub">Due {p.due}</small></div>
              <div><h3>{p.name}</h3><p className="sub">{p.client}</p></div>
              <div className="prog"><motion.div style={{ width: `${p.progress}%` }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay: 0.4 + i * 0.07, ease }} /></div>
              <div className="proj-top">
                <div className="faces">{p.team.map((t) => <span key={t} style={{ background: team[t].c }}>{team[t].i}</span>)}</div>
                <b className="tnum">{p.progress}%</b>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Page>
  );
}

/* ---------------- Invoices ---------------- */
export function Invoices({ toast }) {
  const [f, setF] = useState('All');
  const list = invoices.filter((x) => f === 'All' || x.status === f);
  const due = invoices.filter((x) => x.status !== 'Paid').reduce((a, x) => a + x.amount, 0);
  const cls = { Paid: 'live', Due: 'idle', Overdue: 'over' };
  return (
    <Page>
      <Head title="Invoices" sub={`${invoices.length} invoices · ${money(due)} waiting to be paid`}>
        <Seg id="if" value={f} onChange={setF} options={['All', 'Due', 'Overdue', 'Paid'].map((v) => ({ v, label: v }))} />
        <button className="btn dark" onClick={() => toast('Draft invoice INV-1049 created')}><FileText /> New invoice</button>
      </Head>
      <Item className="glass card scroll-x" hover={false}>
        <table className="table">
          <thead><tr><th>Invoice</th><th>Client</th><th>Issued</th><th>Due</th><th className="num">Amount</th><th>Status</th></tr></thead>
          <tbody>
            <AnimatePresence initial={false}>
              {list.map((x, i) => (
                <motion.tr key={x.no} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0, transition: { delay: 0.3 + i * 0.04 } }} exit={{ opacity: 0 }}>
                  <td><b>{x.no}</b></td><td>{x.client}</td><td>{x.issued}</td><td>{x.due}</td>
                  <td className="num"><b>{money(x.amount)}</b></td>
                  <td><span className={`status ${cls[x.status]}`}>{x.status}</span></td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </Item>
    </Page>
  );
}

/* ---------------- Sections not in the demo ---------------- */
export function Soon({ title, go }) {
  return (
    <Page>
      <Head title={title} sub="This section is not part of the demo yet" />
      <Item className="glass card empty" hover={false}>
        <Sparkles size={28} style={{ color: '#7a1f33' }} />
        <h3 style={{ marginTop: 10 }}>{title} is coming next</h3>
        <p className="sub" style={{ margin: '4px 0 16px' }}>The dashboard, analytics, clients, projects and invoices pages are fully built.</p>
        <button className="btn dark" onClick={() => go('dashboard')}>Back to dashboard</button>
      </Item>
    </Page>
  );
}
