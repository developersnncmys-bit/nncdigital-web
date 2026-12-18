'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './CRMDashboard.module.css'

// Sales CRM dashboard mockup. Shares the chrome (sidebar / top bar / view
// head / toast) + CSS module with CRMDashboard, but ships four sales-only
// views that would feel generic on the homepage: Dashboard (pipeline-value
// KPIs + forecast chart + hot deals), Pipeline (horizontal funnel chart),
// Deals (deal table with owner + stage + expected close), Forecast (quota
// attainment donut + per-rep scorecard).
//
// Why a separate component instead of CRMDashboard variants: these views
// are shaped by sales language (pipeline value, win rate, quota, forecast)
// that would overfit the homepage Showcase. Keeping two components lets
// each page tell its own story without a prop-driven switch.

const ICON = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  funnel: 'M3 4h18l-7 8v6l-4 2v-8z',
  bolt: 'M13 2 3 14h7l-1 8 10-12h-7z',
  forecast: 'M3 17l6-6 4 4 7-8M14 7h7v7',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  plus: 'M12 5v14M5 12h14',
  check: 'M20 6 9 17l-5-5',
}
const Svg = ({ d, sw = 2 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d.split('M').filter(Boolean).map((seg, i) => <path key={i} d={'M' + seg} />)}
  </svg>
)

function Num({ to, prefix = '', suffix = '', decimals = 0 }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to); return undefined
    }
    let raf, start
    const dur = 1000
    const ease = (t) => 1 - (1 - t) ** 3
    const step = (now) => {
      if (start === undefined) start = now
      const t = Math.min(1, (now - start) / dur)
      setN(to * ease(t))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [to])
  const v = decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-IN')
  return <>{prefix}{v}{suffix}</>
}

function Spark({ data, up = true }) {
  const w = 64, h = 22
  const max = Math.max(...data), min = Math.min(...data)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - 2 - ((v - min) / (max - min || 1)) * (h - 4)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
  return (
    <svg className={styles.spark} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={pts} fill="none" stroke={up ? 'var(--navy, #0b5cff)' : '#ef4444'} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Forecast chart — three stacked bands (Committed · Best case · Pipeline) on
// a weekly timeline. Tells the "live forecast from the pipeline" story.
const WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
const COMMIT = [22, 26, 30, 28, 34, 38, 42, 48]
const BEST = [34, 38, 44, 46, 52, 58, 64, 72]
const QUOTA = 50
function ForecastChart() {
  const w = 300, h = 110, pad = 6
  const max = Math.max(...BEST, QUOTA) * 1.1
  const bar = (w - pad * 2) / WEEKS.length - 4
  return (
    <div className={styles.chartWrap}>
      <span className={styles.grid} aria-hidden="true" />
      <svg className={styles.chartSvg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sdBest" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(122,162,255,0.55)" />
            <stop offset="100%" stopColor="rgba(122,162,255,0.08)" />
          </linearGradient>
          <linearGradient id="sdCommit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b5cff" />
            <stop offset="100%" stopColor="#3f74ff" />
          </linearGradient>
        </defs>
        {/* Quota line */}
        <line
          x1={pad} y1={h - (QUOTA / max) * (h - 12) - 6}
          x2={w - pad} y2={h - (QUOTA / max) * (h - 12) - 6}
          stroke="#ef4444" strokeWidth="1" strokeDasharray="4 3" vectorEffect="non-scaling-stroke"
        />
        {WEEKS.map((week, i) => {
          const x = pad + i * ((w - pad * 2) / WEEKS.length) + 2
          const bestH = (BEST[i] / max) * (h - 12)
          const commitH = (COMMIT[i] / max) * (h - 12)
          return (
            <g key={week}>
              <rect x={x} y={h - bestH - 6} width={bar} height={bestH} fill="url(#sdBest)" rx="2" />
              <rect x={x} y={h - commitH - 6} width={bar} height={commitH} fill="url(#sdCommit)" rx="2" />
            </g>
          )
        })}
      </svg>
      <span className={styles.chartTip}>Q4 ₹2.4Cr<i>▲ 22%</i></span>
    </div>
  )
}

// Progress donut — sized to fit the forecast card.
function Donut({ pct }) {
  const r = 52, c = 2 * Math.PI * r
  const off = c - (pct / 100) * c
  return (
    <div className={styles.donutWrap}>
      <svg viewBox="0 0 120 120" className={styles.donut} aria-hidden="true">
        <defs>
          <linearGradient id="sdDonut" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3f74ff" />
            <stop offset="100%" stopColor="#0a44c8" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--paper, #eef1f7)" strokeWidth="12" />
        <circle
          className={styles.donutVal}
          cx="60" cy="60" r={r} fill="none" stroke="url(#sdDonut)" strokeWidth="12" strokeLinecap="round"
          transform="rotate(-90 60 60)"
          style={{ strokeDasharray: c, '--c': c, '--off': off }}
        />
      </svg>
      <span className={styles.donutCenter}><b><Num to={pct} suffix="%" /></b><i>of quota</i></span>
    </div>
  )
}

/* ---------------- modules + data ---------------- */
const MODULES = [
  { key: 'overview', label: 'Dashboard', icon: 'grid' },
  { key: 'pipeline', label: 'Pipeline', icon: 'funnel' },
  { key: 'deals', label: 'Deals', icon: 'bolt' },
  { key: 'forecast', label: 'Forecast', icon: 'forecast' },
]

const KPIS = [
  { label: 'Pipeline value', to: 2.4, decimals: 1, prefix: '₹', suffix: 'Cr', delta: '+22%', spark: [6, 8, 9, 11, 13, 14, 16, 18] },
  { label: 'Closing this week', to: 14, delta: '₹48L', spark: [4, 5, 7, 8, 10, 11, 13, 14] },
  { label: 'Win rate', to: 42, suffix: '%', delta: '+6%', spark: [30, 32, 34, 36, 38, 40, 41, 42] },
  { label: 'Quota', to: 82, suffix: '%', delta: 'Q4', spark: [40, 48, 55, 62, 68, 72, 78, 82] },
]

const HOT_DEALS = [
  { who: 'Sneha P.', what: 'ABC Logistics · negotiation', amt: '₹5.2L', t: '2d', c: '#16a34a', ini: 'SP' },
  { who: 'Rohit M.', what: 'Nextgen Cars · quoted', amt: '₹3.8L', t: '4d', c: '#1877f2', ini: 'RM' },
  { who: 'Imran K.', what: 'Starlight Bakery · verbal yes', amt: '₹1.9L', t: 'today', c: '#a855f7', ini: 'IK' },
]

// Funnel — widths taper from 100% down to ~26%. Count + value shown inside
// the bar; stage label sits to the left.
const FUNNEL = [
  { stage: 'New', count: 184, value: '₹2.4Cr', width: 100, color: '#60a5fa' },
  { stage: 'Qualified', count: 96, value: '₹1.6Cr', width: 80, color: '#3b82f6' },
  { stage: 'Quoted', count: 54, value: '₹92L', width: 60, color: '#2563eb' },
  { stage: 'Negotiation', count: 28, value: '₹64L', width: 42, color: '#1d4ed8' },
  { stage: 'Won', count: 14, value: '₹48L', width: 26, color: '#16a34a' },
]

const DEALS = [
  { name: 'ABC Logistics', owner: 'Sneha P.', stage: 'Negotiation', value: '₹5.2L', close: 'Dec 20', hot: true },
  { name: 'Nextgen Cars', owner: 'Rohit M.', stage: 'Quoted', value: '₹3.8L', close: 'Dec 18', hot: true },
  { name: 'Trenz Retail', owner: 'Imran K.', stage: 'Qualified', value: '₹2.9L', close: 'Dec 24' },
  { name: 'Rohit Industries', owner: 'Priya K.', stage: 'Quoted', value: '₹2.4L', close: 'Dec 22' },
  { name: 'Luma Textiles', owner: 'Vikram S.', stage: 'New', value: '₹1.6L', close: 'Jan 05' },
]

const TEAM = [
  { name: 'Sneha P.', c: '#16a34a', ini: 'SP', won: 12, target: 15, pct: 80 },
  { name: 'Rohit M.', c: '#1877f2', ini: 'RM', won: 10, target: 15, pct: 67 },
  { name: 'Imran K.', c: '#a855f7', ini: 'IK', won: 9, target: 12, pct: 75 },
  { name: 'Priya K.', c: '#f59e0b', ini: 'PK', won: 7, target: 12, pct: 58 },
]

const TOASTS = [
  { ini: 'SP', c: '#16a34a', b: 'Deal won', i: 'ABC Logistics · ₹5.2L closed' },
  { ini: '📈', c: '#0b5cff', b: 'Forecast updated', i: 'Q4 now at 82% of quota' },
  { ini: 'RM', c: '#1877f2', b: 'Stage moved', i: 'Nextgen Cars → Negotiation' },
]

/* ---------------- views ---------------- */
function Overview() {
  return (
    <div className={styles.view}>
      <div className={styles.kpis}>
        {KPIS.map((k, i) => (
          <div className={styles.kpi} style={{ animationDelay: `${i * 70}ms` }} key={k.label}>
            <span className={styles.kLabel}>{k.label}</span>
            <span className={styles.kVal}>
              <Num to={k.to} decimals={k.decimals} prefix={k.prefix} suffix={k.suffix} />
            </span>
            <span className={styles.kRow}>
              <span className={styles.kDelta}>▲ {k.delta}</span>
              <Spark data={k.spark} />
            </span>
          </div>
        ))}
      </div>
      <div className={styles.panelRow}>
        <div className={styles.chartCard} style={{ animationDelay: '160ms' }}>
          <div className={styles.cardHead}><span>Weekly forecast · committed vs best</span><span className={styles.live}><i />Live</span></div>
          <ForecastChart />
        </div>
        <div className={styles.feed} style={{ animationDelay: '220ms' }}>
          <div className={styles.cardHead}><span>Closing soon</span></div>
          {HOT_DEALS.map((f, i) => (
            <div className={styles.feedItem} key={i} style={{ animationDelay: `${320 + i * 90}ms` }}>
              <span className={styles.fAv} style={{ background: f.c }}>{f.ini}</span>
              <span className={styles.fText}><b>{f.what.split(' · ')[0]}</b> {f.what.split(' · ')[1]}</span>
              <span className={styles.fTime}>{f.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Funnel view — horizontal tapering bars. Each stage is a flex row with a
// left-aligned stage label, a center colored bar whose width is proportional
// to pipeline share, and a right-aligned count + value.
function Pipeline() {
  return (
    <div className={styles.view}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9em', padding: '0.4em 0' }}>
        {FUNNEL.map((f, i) => (
          <div
            key={f.stage}
            style={{
              display: 'grid',
              gridTemplateColumns: '7em 1fr 7em',
              gap: '0.8em',
              alignItems: 'center',
              fontSize: '1em',
              animation: 'none',
              animationDelay: `${i * 90}ms`,
            }}
            className={styles.kpi}
          >
            <span style={{ fontWeight: 600, color: 'var(--ink, #0f172a)', fontSize: '0.92em' }}>{f.stage}</span>
            <span style={{ position: 'relative', height: '2em', display: 'flex', alignItems: 'center' }}>
              <span
                style={{
                  display: 'block',
                  height: '100%',
                  width: `${f.width}%`,
                  background: `linear-gradient(90deg, ${f.color} 0%, ${f.color}cc 100%)`,
                  borderRadius: '0.4em',
                  boxShadow: `0 0.15em 0.6em ${f.color}33`,
                  transition: 'width 600ms cubic-bezier(.2,.8,.2,1)',
                }}
              />
              <span style={{ position: 'absolute', left: '0.7em', color: '#fff', fontWeight: 600, fontSize: '0.82em', textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
                {f.count} deals
              </span>
            </span>
            <span style={{ textAlign: 'right', fontWeight: 700, color: 'var(--navy, #0b5cff)', fontSize: '0.92em' }}>{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Deals() {
  return (
    <div className={styles.view}>
      <div className={styles.tableCard}>
        <div className={styles.thead}>
          <span>Deal</span><span>Owner</span><span>Stage</span><span className={styles.tRight}>Value</span>
        </div>
        {DEALS.map((d, i) => (
          <div className={styles.trow} key={d.name} style={{ animationDelay: `${i * 70}ms` }}>
            <span className={styles.tName}>
              <span className={styles.tDot} data-on={d.hot} />{d.name}
            </span>
            <span className={styles.tMuted}>{d.owner}</span>
            <span className={styles.tMuted}>{d.stage}</span>
            <span className={styles.tRight}>
              <span className={d.hot ? styles.feePaid : styles.feeDue}>{d.value}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Forecast() {
  return (
    <div className={styles.view}>
      <div className={styles.panelRow}>
        <div className={styles.collectCard} style={{ animationDelay: '60ms' }}>
          <Donut pct={82} />
          <div className={styles.feesMeta}>
            <span className={styles.cBig}><Num to={1.97} decimals={2} prefix="₹" suffix="Cr" /></span>
            <span className={styles.cLabel}>won of ₹2.4Cr Q4 quota</span>
            <span className={styles.cChip}>▲ 14 days to close ₹43L</span>
          </div>
        </div>
        <div className={styles.pending} style={{ animationDelay: '140ms' }}>
          <div className={styles.cardHead}><span>Team scorecard</span><span className={styles.pendTotal}>Q4</span></div>
          {TEAM.map((t, i) => (
            <div className={styles.pRow} key={t.name} style={{ animationDelay: `${220 + i * 80}ms` }}>
              <span className={styles.pInfo}>
                <b>
                  <span style={{ display: 'inline-block', width: '1.4em', height: '1.4em', borderRadius: '50%', background: t.c, color: '#fff', textAlign: 'center', lineHeight: '1.4em', fontSize: '0.75em', fontWeight: 700, marginRight: '0.5em' }}>{t.ini}</span>
                  {t.name}
                </b>
                <i>{t.won} / {t.target} deals · {t.pct}% of target</i>
              </span>
              <span className={styles.pAmt}>{t.pct}%</span>
              <span style={{ display: 'inline-block', width: '2.6em', height: '0.35em', borderRadius: '0.2em', background: 'var(--paper, #eef1f7)', position: 'relative', overflow: 'hidden' }}>
                <span style={{ position: 'absolute', inset: 0, width: `${t.pct}%`, background: t.pct >= 75 ? '#16a34a' : t.pct >= 60 ? '#f59e0b' : '#ef4444', borderRadius: '0.2em' }} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const VIEWS = { overview: Overview, pipeline: Pipeline, deals: Deals, forecast: Forecast }

/* ---------------- shell ---------------- */
export default function SalesDashboard({ showFloats = true, flat = false, compact = false } = {}) {
  const ref = useRef(null)
  const [run, setRun] = useState(false)
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(null)
  const prevRef = useRef(active)
  const [toast, setToast] = useState(0)
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => setRun(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!run || paused) return undefined
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setActive((a) => (a + 1) % MODULES.length), 4200)
    return () => clearInterval(id)
  }, [run, paused])

  useEffect(() => {
    if (prevRef.current === active) return undefined
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      prevRef.current = active
      return undefined
    }
    setPrev(prevRef.current)
    prevRef.current = active
    const t = setTimeout(() => setPrev(null), 550)
    return () => clearTimeout(t)
  }, [active])

  useEffect(() => {
    if (!run) return undefined
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let hide
    const id = setInterval(() => {
      setToast((t) => (t + 1) % TOASTS.length)
      setShowToast(true)
      hide = setTimeout(() => setShowToast(false), 2600)
    }, 4200)
    return () => { clearInterval(id); clearTimeout(hide) }
  }, [run])

  const View = VIEWS[MODULES[active].key]
  const tt = TOASTS[toast]

  return (
    <div
      className={`${styles.stage} ${flat ? styles.stageFlat : ''} ${compact ? styles.stageCompact : ''}`}
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className={styles.glow} aria-hidden="true" />

      <div className={styles.card}>
        <aside className={styles.side}>
          <div className={styles.brand}>
            <span className={styles.brandDot} aria-hidden="true" />
            <span className={styles.brandName}>NNC Sales</span>
          </div>
          <span className={styles.navLabelTop}>Menu</span>
          <nav className={styles.nav}>
            {MODULES.map((m, i) => (
              <button
                type="button"
                key={m.key}
                className={`${styles.navItem} ${i === active ? styles.navActive : ''}`}
                onClick={() => setActive(i)}
                aria-current={i === active ? 'page' : undefined}
              >
                <span className={styles.navIcon}><Svg d={ICON[m.icon]} /></span>
                <span className={styles.navText}>{m.label}</span>
              </button>
            ))}
          </nav>
          <div className={styles.upsell}>
            <span className={styles.upIcon}><Svg d={ICON.forecast} /></span>
            <span>Sales plan<i>Pipeline · forecast · WhatsApp</i></span>
          </div>
        </aside>

        <div className={styles.body}>
          <header className={styles.top}>
            <span className={styles.searchBox}>
              <Svg d={ICON.search} />
              <span className={styles.searchPh}>Search deals, contacts…</span>
            </span>
            <span className={styles.topSpacer} />
            <button type="button" className={styles.newBtn}><Svg d={ICON.plus} />Deal</button>
            <button type="button" className={styles.iconBtn} aria-label="Notifications">
              <Svg d={ICON.bell} /><i className={styles.badge} />
            </button>
            <span className={styles.avatar}>SP</span>
          </header>

          <div className={styles.viewHead}>
            <h3 className={styles.viewTitle}>{MODULES[active].label}</h3>
            <span className={styles.crumbs}>NNC Sales CRM · {MODULES[active].label}</span>
          </div>

          <div className={styles.viewport}>
            {prev !== null && (() => {
              const PrevView = VIEWS[MODULES[prev].key]
              return (
                <div className={`${styles.viewSlot} ${styles.viewExit}`} key={`exit-${prev}`}>
                  <PrevView />
                </div>
              )
            })()}
            <div
              className={`${styles.viewSlot} ${prev !== null ? styles.viewEnter : ''}`}
              key={`enter-${active}`}
            >
              <View />
            </div>
          </div>

          <span className={`${styles.toast} ${showToast ? styles.toastOn : ''}`} aria-hidden="true">
            <span className={styles.toastAv} style={{ background: tt.c }}>{tt.ini}</span>
            <span className={styles.toastText}><b>{tt.b}</b><i>{tt.i}</i></span>
            <span className={styles.toastCheck}><Svg d={ICON.check} /></span>
          </span>
        </div>
      </div>

      {showFloats && (
        <>
          <span className={styles.floatA} aria-hidden="true">
            <span className={styles.faRing}><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="var(--paper,#eef1f7)" strokeWidth="5" /><circle cx="18" cy="18" r="15" fill="none" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" strokeDasharray="94.2" strokeDashoffset="18" transform="rotate(-90 18 18)" /></svg></span>
            <span className={styles.faText}><b>82%</b><i>of Q4 quota</i></span>
          </span>
          <span className={styles.floatB} aria-hidden="true">
            <span className={styles.stack}>
              <i style={{ background: '#16a34a' }}>SP</i>
              <i style={{ background: '#1877f2' }}>RM</i>
              <i style={{ background: '#a855f7' }}>IK</i>
              <i className={styles.stackMore}>+6</i>
            </span>
            <span className={styles.faText}><b>₹2.4Cr</b><i>in pipeline</i></span>
          </span>
        </>
      )}
    </div>
  )
}
