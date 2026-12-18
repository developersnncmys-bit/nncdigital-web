// SVG dashboard mockups for the Sales CRM feature tabs. Each mockup is a
// self-contained block rendered inside a FeatureTabs `panelMedia` container
// (full-width, aspect ratio set by inner padding). Uses a shared window-chrome
// frame so the four tabs feel like one product shown from four angles.

const COLORS = {
  ink: '#0f172a',
  muted: '#64748b',
  line: '#e2e8f0',
  paper: '#f8fafc',
  navy: '#0b5cff',
  navyDeep: '#0a44c8',
  green: '#16a34a',
  amber: '#f59e0b',
  wa: '#25d366',
  waBubble: '#dcf8c6',
  red: '#ef4444',
}

// Fixed outer height so every mockup renders at the exact same size across
// the four feature tabs. Body fills remaining height after the title bar,
// and each mockup's internal layout stretches to use the slot cleanly.
function Frame({ title, badge, children }) {
  return (
    <div style={{
      width: '100%',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: '#fff',
      fontFamily: 'var(--font-jakarta, system-ui), sans-serif',
      borderRadius: 14,
      overflow: 'hidden',
      boxShadow: '0 8px 40px rgba(15,23,42,0.08), 0 2px 8px rgba(15,23,42,0.04)',
      border: `1px solid ${COLORS.line}`,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 14px',
        background: COLORS.paper,
        borderBottom: `1px solid ${COLORS.line}`,
        flexShrink: 0,
      }}>
        <span style={{ display: 'flex', gap: 6 }} aria-hidden="true">
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
        </span>
        <span style={{ marginLeft: 6, fontSize: 12, color: COLORS.muted, fontWeight: 500 }}>
          {title}
        </span>
        {badge && (
          <span style={{
            marginLeft: 'auto',
            fontSize: 10,
            fontWeight: 600,
            color: '#fff',
            background: COLORS.navy,
            padding: '3px 8px',
            borderRadius: 999,
            letterSpacing: 0.3,
          }}>{badge}</span>
        )}
      </div>
      <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</div>
    </div>
  )
}

/* ============================================================
   1. Lead Management — inbox-style feed with source badges
   ============================================================ */
const SOURCE_COLORS = {
  WhatsApp: COLORS.wa,
  Web: COLORS.navy,
  Call: COLORS.amber,
  Ads: '#a855f7',
}

const LEADS = [
  { src: 'WhatsApp', name: 'Rohit Sharma', co: 'Rohit Industries · Manufacturing', amt: '₹2.4L', t: 'now', owner: 'SP', ownerC: COLORS.green },
  { src: 'Web', name: 'Priya Patel', co: 'Nextgen Cars · Automotive', amt: '₹3.8L', t: '3m', owner: 'RM', ownerC: '#1877f2' },
  { src: 'Call', name: 'Imran Khan', co: 'ABC Logistics · Logistics', amt: '₹5.2L', t: '12m', owner: 'IK', ownerC: '#a855f7' },
  { src: 'WhatsApp', name: 'Sneha Patil', co: 'Trenz Retail · Retail', amt: '₹1.6L', t: '28m', owner: 'SP', ownerC: COLORS.green },
  { src: 'Ads', name: 'Vikram Singh', co: 'Luma Textiles · Retail', amt: '₹2.9L', t: '41m', owner: 'PK', ownerC: COLORS.amber },
]

export function LeadInboxMockup() {
  return (
    <Frame title="NNC Sales CRM · Leads" badge="LIVE">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['All 184', 'WhatsApp 92', 'Web 48', 'Hot 14'].map((f, i) => (
            <span key={f} style={{
              fontSize: 11,
              fontWeight: 600,
              padding: '5px 10px',
              borderRadius: 999,
              color: i === 0 ? '#fff' : COLORS.ink,
              background: i === 0 ? COLORS.navy : COLORS.paper,
              border: i === 0 ? 'none' : `1px solid ${COLORS.line}`,
            }}>{f}</span>
          ))}
        </div>
        <span style={{ fontSize: 11, color: COLORS.muted, fontWeight: 500 }}>Sort: Newest ▾</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {LEADS.map((l, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '68px 1fr auto auto',
            alignItems: 'center',
            gap: 12,
            padding: '12px 14px',
            background: i === 0 ? '#eff6ff' : '#fff',
            border: `1px solid ${i === 0 ? '#bfdbfe' : COLORS.line}`,
            borderRadius: 10,
            flex: 1,
            minHeight: 0,
          }}>
            <span style={{
              fontSize: 10,
              fontWeight: 700,
              color: '#fff',
              background: SOURCE_COLORS[l.src],
              padding: '4px 8px',
              borderRadius: 6,
              textAlign: 'center',
              letterSpacing: 0.3,
            }}>{l.src.toUpperCase()}</span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.ink }}>{l.name}</span>
              <span style={{ fontSize: 11, color: COLORS.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.co}</span>
            </span>
            <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.navy }}>{l.amt}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                width: 24, height: 24, borderRadius: '50%',
                background: l.ownerC, color: '#fff',
                fontSize: 10, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{l.owner}</span>
              <span style={{ fontSize: 10, color: COLORS.muted, minWidth: 28, textAlign: 'right' }}>{l.t}</span>
            </span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   2. Sales Pipeline — kanban with deal cards
   ============================================================ */
const PIPE_COLUMNS = [
  {
    title: 'New', count: 14, color: '#60a5fa',
    cards: [
      { co: 'Luma Textiles', ind: 'Retail', amt: '₹1.6L', owner: 'VS', ownerC: '#f59e0b' },
      { co: 'Clearpoint Media', ind: 'Services', amt: '₹2.2L', owner: 'PK', ownerC: COLORS.amber },
    ],
  },
  {
    title: 'Qualified', count: 9, color: '#3b82f6',
    cards: [
      { co: 'Rohit Industries', ind: 'Manufacturing', amt: '₹2.4L', owner: 'RM', ownerC: '#1877f2' },
      { co: 'Trenz Retail', ind: 'Retail', amt: '₹2.9L', owner: 'IK', ownerC: '#a855f7' },
    ],
  },
  {
    title: 'Quoted', count: 6, color: COLORS.navy,
    cards: [
      { co: 'Nextgen Cars', ind: 'Automotive', amt: '₹3.8L', owner: 'RM', ownerC: '#1877f2' },
    ],
  },
  {
    title: 'Negotiation', count: 4, color: COLORS.navyDeep,
    cards: [
      { co: 'ABC Logistics', ind: 'Logistics', amt: '₹5.2L', owner: 'SP', ownerC: COLORS.green, hot: true },
      { co: 'Starlight F&B', ind: 'F&B', amt: '₹1.9L', owner: 'IK', ownerC: '#a855f7' },
    ],
  },
]

export function PipelineKanbanMockup() {
  return (
    <Frame title="NNC Sales CRM · Pipeline" badge="Q4 ₹2.4Cr">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, flex: 1 }}>
        {PIPE_COLUMNS.map((col) => (
          <div key={col.title} style={{
            background: COLORS.paper,
            borderRadius: 10,
            padding: 10,
            border: `1px solid ${COLORS.line}`,
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: col.color }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, flex: 1 }}>{col.title}</span>
              <span style={{
                fontSize: 10, fontWeight: 600, color: COLORS.muted,
                background: '#fff', padding: '2px 7px', borderRadius: 999, border: `1px solid ${COLORS.line}`,
              }}>{col.count}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
              {col.cards.map((c, i) => (
                <div key={i} style={{
                  background: '#fff',
                  borderRadius: 8,
                  padding: '10px 11px',
                  border: `1px solid ${c.hot ? '#fecaca' : COLORS.line}`,
                  boxShadow: '0 1px 3px rgba(15,23,42,0.04)',
                  position: 'relative',
                }}>
                  {c.hot && (
                    <span style={{
                      position: 'absolute', top: -6, right: 6,
                      fontSize: 9, fontWeight: 700, color: '#fff',
                      background: COLORS.red, padding: '2px 6px', borderRadius: 999,
                    }}>HOT</span>
                  )}
                  <span style={{ display: 'block', fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 2 }}>{c.co}</span>
                  <span style={{ display: 'block', fontSize: 10, color: COLORS.muted, marginBottom: 8 }}>{c.ind}</span>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.navy }}>{c.amt}</span>
                    <span style={{
                      width: 20, height: 20, borderRadius: '50%',
                      background: c.ownerC, color: '#fff',
                      fontSize: 9, fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{c.owner}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   3. Forecasting — bar chart + quota line + stat tiles
   ============================================================ */
const FORECAST_WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
const FORECAST_COMMIT = [22, 26, 30, 28, 34, 38, 42, 48]
const FORECAST_BEST = [34, 38, 44, 46, 52, 58, 64, 72]
const FORECAST_QUOTA = 50

export function ForecastChartMockup() {
  const w = 540, h = 200, pad = 28
  const max = Math.max(...FORECAST_BEST, FORECAST_QUOTA) * 1.1
  const barGroupW = (w - pad * 2) / FORECAST_WEEKS.length
  const barW = barGroupW - 10
  const quotaY = h - pad - (FORECAST_QUOTA / max) * (h - pad * 2)

  return (
    <Frame title="NNC Sales CRM · Forecast" badge="Q4 LIVE">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 11, color: COLORS.muted, fontWeight: 500 }}>Quarterly forecast</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.ink, marginTop: 2 }}>
            ₹1.97Cr <span style={{ fontSize: 12, color: COLORS.green, fontWeight: 600, marginLeft: 6 }}>▲ 22% vs Q3</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, fontSize: 10, color: COLORS.muted }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 10, height: 10, background: COLORS.navy, borderRadius: 2 }} />Committed
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 10, height: 10, background: 'rgba(122,162,255,0.4)', borderRadius: 2 }} />Best case
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 14, height: 2, background: COLORS.red }} />Quota
          </span>
        </div>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block', flex: 1, minHeight: 0 }} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <linearGradient id="smBest" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(122,162,255,0.6)" />
            <stop offset="100%" stopColor="rgba(122,162,255,0.1)" />
          </linearGradient>
          <linearGradient id="smCommit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.navy} />
            <stop offset="100%" stopColor="#3f74ff" />
          </linearGradient>
        </defs>
        {/* grid lines */}
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={pad} y1={pad + (h - pad * 2) * f} x2={w - pad} y2={pad + (h - pad * 2) * f}
            stroke={COLORS.line} strokeWidth="1" strokeDasharray="2 3" />
        ))}
        {/* bars */}
        {FORECAST_WEEKS.map((week, i) => {
          const x = pad + i * barGroupW + 5
          const bestH = (FORECAST_BEST[i] / max) * (h - pad * 2)
          const commitH = (FORECAST_COMMIT[i] / max) * (h - pad * 2)
          return (
            <g key={week}>
              <rect x={x} y={h - pad - bestH} width={barW} height={bestH} fill="url(#smBest)" rx="3" />
              <rect x={x} y={h - pad - commitH} width={barW} height={commitH} fill="url(#smCommit)" rx="3" />
              <text x={x + barW / 2} y={h - pad + 14} fontSize="9" fill={COLORS.muted} textAnchor="middle">{week}</text>
            </g>
          )
        })}
        {/* quota line */}
        <line x1={pad} y1={quotaY} x2={w - pad} y2={quotaY}
          stroke={COLORS.red} strokeWidth="1.5" strokeDasharray="5 4" />
        <text x={w - pad - 4} y={quotaY - 5} fontSize="9" fill={COLORS.red} textAnchor="end" fontWeight="600">
          Quota ₹50L / wk
        </text>
      </svg>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 10 }}>
        {[
          { label: 'Committed', val: '₹1.43Cr', delta: '82% of quota' },
          { label: 'Best case', val: '₹2.12Cr', delta: '+₹69L upside' },
          { label: 'Pipeline', val: '₹2.4Cr', delta: '184 open deals' },
        ].map((s) => (
          <div key={s.label} style={{
            background: COLORS.paper, borderRadius: 10, padding: '10px 12px', border: `1px solid ${COLORS.line}`,
          }}>
            <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.3 }}>{s.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.ink, margin: '2px 0' }}>{s.val}</div>
            <div style={{ fontSize: 10, color: COLORS.green, fontWeight: 600 }}>{s.delta}</div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   4. WhatsApp Selling — deal panel + conversation split
   ============================================================ */
const CHAT = [
  { from: 'them', text: "Hi, saw your fleet GPS proposal — can you cover 3 branches by Dec 20?", t: '10:12' },
  { from: 'me', text: "Yes. Sending a bundled quote for all 3 branches now.", t: '10:14' },
  { from: 'them', text: "Perfect. Need GST invoice to each branch separately.", t: '10:15' },
  { from: 'me', text: "Noted. 3 GST invoices, one per branch. Quote attached.", t: '10:18', attach: 'Quote-ABC.pdf' },
  { from: 'them', text: "Looks good 👍 Confirming today.", t: '10:24' },
]

export function WhatsAppChatMockup() {
  return (
    <Frame title="NNC Sales CRM · Deal + WhatsApp" badge="LINKED">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 14, flex: 1 }}>
        {/* Deal panel */}
        <div style={{ background: COLORS.paper, borderRadius: 10, padding: 14, border: `1px solid ${COLORS.line}`, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.3 }}>Deal</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.ink, margin: '2px 0 10px' }}>ABC Logistics</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[
              { k: 'Stage', v: 'Negotiation' },
              { k: 'Value', v: '₹5.2L' },
              { k: 'Owner', v: 'Sneha P.' },
              { k: 'Close', v: 'Dec 20' },
            ].map((r) => (
              <div key={r.k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                <span style={{ color: COLORS.muted }}>{r.k}</span>
                <span style={{ fontWeight: 600, color: COLORS.ink }}>{r.v}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${COLORS.line}` }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.3, marginBottom: 6 }}>Next actions</div>
            <div style={{ fontSize: 11, color: COLORS.ink, lineHeight: 1.5 }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'start' }}>
                <span style={{ color: COLORS.green, fontWeight: 700 }}>✓</span>
                <span>Quote shared on WhatsApp</span>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'start', marginTop: 4 }}>
                <span style={{ color: COLORS.amber, fontWeight: 700 }}>○</span>
                <span>Call back today 4pm</span>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp conversation */}
        <div style={{
          background: '#e5ddd5', borderRadius: 10, padding: 10,
          backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4) 1px, transparent 1px), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          border: `1px solid ${COLORS.line}`,
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#075e54', color: '#fff',
            margin: '-10px -10px 10px', padding: '8px 12px',
            borderRadius: '10px 10px 0 0',
          }}>
            <span style={{
              width: 24, height: 24, borderRadius: '50%', background: '#ffffff33',
              fontSize: 11, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>AL</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 12, fontWeight: 600 }}>ABC Logistics</span>
              <span style={{ fontSize: 9, opacity: 0.8 }}>online · linked to deal</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {CHAT.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.from === 'me' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  background: m.from === 'me' ? COLORS.waBubble : '#fff',
                  borderRadius: 8,
                  padding: '6px 9px',
                  maxWidth: '80%',
                  boxShadow: '0 1px 1px rgba(0,0,0,0.08)',
                  fontSize: 11,
                  color: COLORS.ink,
                  lineHeight: 1.35,
                }}>
                  {m.attach && (
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '4px 6px', background: '#00000008', borderRadius: 4, marginBottom: 4,
                    }}>
                      <span style={{ fontSize: 14 }}>📎</span>
                      <span style={{ fontSize: 10, fontWeight: 600 }}>{m.attach}</span>
                    </div>
                  )}
                  <div>{m.text}</div>
                  <div style={{ fontSize: 8, color: COLORS.muted, textAlign: 'right', marginTop: 2 }}>
                    {m.t}{m.from === 'me' && ' ✓✓'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  )
}

export const SALES_MOCKUPS = {
  salesLeadInbox: LeadInboxMockup,
  salesPipeline: PipelineKanbanMockup,
  salesForecast: ForecastChartMockup,
  salesWhatsApp: WhatsAppChatMockup,
}
