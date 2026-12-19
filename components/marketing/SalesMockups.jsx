// SVG-style dashboard mockups for the Sales CRM feature tabs. Each mockup is
// a self-contained block rendered inside a FeatureTabs `panelMedia` container
// (full-width, aspect ratio set by inner padding). Four tabs feel like one
// product shown from four angles.
//
// Shared with 12 Sales CRM keyword pages via the FeatureTabs media.component
// lookup. Updates here propagate to every /sales-crm-*/ landing page.

import AnimatedNumber from './AnimatedNumber'
import anim from './MockupAnimations.module.css'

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
  purple: '#a855f7',
  teal: '#14b8a6',
}

/* ============================================================
   Shared primitives
   ============================================================ */
function Frame({ title, badge, children }) {
  return (
    <div style={{
      width: '100%', flex: 1, display: 'flex', flexDirection: 'column',
      background: '#fff',
      fontFamily: 'var(--font-jakarta, system-ui), sans-serif',
      borderRadius: 14, overflow: 'hidden',
      boxShadow: '0 8px 40px rgba(15,23,42,0.08), 0 2px 8px rgba(15,23,42,0.04)',
      border: `1px solid ${COLORS.line}`,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', background: COLORS.paper,
        borderBottom: `1px solid ${COLORS.line}`, flexShrink: 0,
      }}>
        <span style={{ display: 'flex', gap: 6 }} aria-hidden="true">
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
        </span>
        <span style={{ marginLeft: 6, fontSize: 12, color: COLORS.muted, fontWeight: 500 }}>{title}</span>
        {badge && (
          <span className={anim.liveBadge} style={{
            marginLeft: 'auto', fontSize: 10, fontWeight: 600, color: '#fff',
            background: COLORS.navy, padding: '3px 10px', borderRadius: 999, letterSpacing: 0.3,
          }}>
            <span className={anim.liveDot} aria-hidden="true" />
            {badge}
          </span>
        )}
      </div>
      <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</div>
    </div>
  )
}

// Soft pill — tinted background + colored text + small accent dot.
function SoftPill({ color, label, dense }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      fontSize: dense ? 9 : 10, fontWeight: 600,
      padding: dense ? '2px 7px' : '3px 8px', borderRadius: 6,
      color, background: `${color}14`,
      whiteSpace: 'nowrap', width: 'fit-content', letterSpacing: 0.1,
    }}>
      <span style={{ width: dense ? 4 : 5, height: dense ? 4 : 5, borderRadius: '50%', background: color }} />
      {label}
    </span>
  )
}

// Soft-tinted circular avatar with initials in colored text.
function Avatar({ initials, color, size = 24 }) {
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%',
      background: `${color}1a`, color,
      fontSize: Math.round(size * 0.42), fontWeight: 700,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
      border: `1px solid ${color}33`,
    }}>{initials}</span>
  )
}

function Kpi({ label, value, tone, delta }) {
  return (
    <div style={{
      flex: 1, padding: '10px 12px', background: '#fff',
      border: `1px solid ${COLORS.line}`, borderRadius: 10,
    }}>
      <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: 0.3, textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: tone || COLORS.ink, marginTop: 2 }}>
        <AnimatedNumber>{value}</AnimatedNumber>
      </div>
      {delta && (
        <div style={{ fontSize: 10, color: COLORS.green, fontWeight: 600, marginTop: 2 }}>{delta}</div>
      )}
    </div>
  )
}

/* ============================================================
   1. Lead Management — inbox feed with soft source pills
   ============================================================ */
const SOURCE_COLORS = {
  WhatsApp: COLORS.wa,
  Web: COLORS.navy,
  Call: COLORS.amber,
  Ads: COLORS.purple,
}
const LEADS = [
  { src: 'WhatsApp', name: 'Rohit Sharma', co: 'Rohit Industries · Manufacturing', amt: '₹2.4L', t: 'now', owner: 'SP', ownerC: COLORS.green },
  { src: 'Web', name: 'Priya Patel', co: 'Nextgen Cars · Automotive', amt: '₹3.8L', t: '3m', owner: 'RM', ownerC: COLORS.navy },
  { src: 'Call', name: 'Imran Khan', co: 'ABC Logistics · Logistics', amt: '₹5.2L', t: '12m', owner: 'IK', ownerC: COLORS.purple },
  { src: 'WhatsApp', name: 'Sneha Patil', co: 'Trenz Retail · Retail', amt: '₹1.6L', t: '28m', owner: 'SP', ownerC: COLORS.green },
  { src: 'Ads', name: 'Vikram Singh', co: 'Luma Textiles · Retail', amt: '₹2.9L', t: '41m', owner: 'PK', ownerC: COLORS.amber },
]

export function LeadInboxMockup() {
  return (
    <Frame title="NNC Sales CRM · Lead Inbox" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="New · Today" value="184" tone={COLORS.navy} />
        <Kpi label="Hot Leads" value="14" tone={COLORS.red} />
        <Kpi label="Pipeline" value="₹28.4L" tone={COLORS.green} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { label: 'All', count: 184, active: true },
            { label: 'WhatsApp', count: 92, color: COLORS.wa },
            { label: 'Web', count: 48, color: COLORS.navy },
            { label: 'Hot', count: 14, color: COLORS.red },
          ].map((f) => (
            <span key={f.label} style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              fontSize: 10, fontWeight: 600,
              padding: '4px 10px', borderRadius: 6,
              color: f.active ? '#fff' : COLORS.ink,
              background: f.active ? COLORS.navy : '#fff',
              border: f.active ? 'none' : `1px solid ${COLORS.line}`,
            }}>
              {f.color && !f.active && <span style={{ width: 5, height: 5, borderRadius: '50%', background: f.color }} />}
              {f.label} <span style={{ opacity: f.active ? 0.8 : 0.55, fontWeight: 500 }}>{f.count}</span>
            </span>
          ))}
        </div>
        <span style={{ fontSize: 10, color: COLORS.muted, fontWeight: 500 }}>Sort: Newest ▾</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {LEADS.map((l, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '92px 1fr 72px 90px',
            alignItems: 'center',
            gap: 12,
            padding: '11px 14px',
            background: i === 0 ? '#eff6ff' : '#fff',
            border: `1px solid ${i === 0 ? '#bfdbfe' : COLORS.line}`,
            borderRadius: 10,
          }}>
            <SoftPill color={SOURCE_COLORS[l.src]} label={l.src} />
            <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: COLORS.ink }}>{l.name}</span>
              <span style={{ fontSize: 10.5, color: COLORS.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.co}</span>
            </span>
            <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.ink }}>{l.amt}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end' }}>
              <Avatar initials={l.owner} color={l.ownerC} size={22} />
              <span style={{ fontSize: 10, color: COLORS.muted, minWidth: 24, textAlign: 'right' }}>{l.t}</span>
            </span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   2. Sales Pipeline — kanban with soft stage dots + deal cards
   ============================================================ */
const PIPE_COLUMNS = [
  { title: 'New', count: 14, color: COLORS.navy,
    cards: [
      { co: 'Luma Textiles', ind: 'Retail · ₹1.6L', owner: 'VS', ownerC: COLORS.amber },
      { co: 'Clearpoint Media', ind: 'Services · ₹2.2L', owner: 'PK', ownerC: COLORS.amber },
    ] },
  { title: 'Qualified', count: 9, color: COLORS.teal,
    cards: [
      { co: 'Rohit Industries', ind: 'Manufacturing · ₹2.4L', owner: 'RM', ownerC: COLORS.navy },
      { co: 'Trenz Retail', ind: 'Retail · ₹2.9L', owner: 'IK', ownerC: COLORS.purple },
    ] },
  { title: 'Quoted', count: 6, color: COLORS.amber,
    cards: [
      { co: 'Nextgen Cars', ind: 'Automotive · ₹3.8L', owner: 'RM', ownerC: COLORS.navy },
    ] },
  { title: 'Negotiating', count: 4, color: COLORS.purple,
    cards: [
      { co: 'ABC Logistics', ind: 'Logistics · ₹5.2L', owner: 'SP', ownerC: COLORS.green, hot: true },
      { co: 'Starlight F&B', ind: 'F&B · ₹1.9L', owner: 'IK', ownerC: COLORS.purple },
    ] },
]

export function PipelineKanbanMockup() {
  return (
    <Frame title="NNC Sales CRM · Pipeline" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Open Deals" value="33" tone={COLORS.navy} />
        <Kpi label="Pipeline Value" value="₹28.4L" tone={COLORS.green} />
        <Kpi label="Win Rate · 90d" value="38%" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, flex: 1, minHeight: 0 }}>
        {PIPE_COLUMNS.map((col) => (
          <div key={col.title} style={{
            background: COLORS.paper, borderRadius: 10, padding: 10,
            border: `1px solid ${COLORS.line}`,
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: col.color }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, flex: 1 }}>{col.title}</span>
              <span style={{
                fontSize: 10, fontWeight: 600, color: COLORS.muted,
                background: '#fff', padding: '2px 7px', borderRadius: 6,
                border: `1px solid ${COLORS.line}`,
              }}>{col.count}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
              {col.cards.map((c, i) => (
                <div key={i} style={{
                  background: '#fff', borderRadius: 8, padding: '10px 11px',
                  border: `1px solid ${c.hot ? `${COLORS.red}44` : COLORS.line}`,
                  boxShadow: '0 1px 3px rgba(15,23,42,0.04)',
                  position: 'relative',
                }}>
                  {c.hot && (
                    <span style={{ position: 'absolute', top: -7, right: 6 }}>
                      <SoftPill color={COLORS.red} label="Hot" dense />
                    </span>
                  )}
                  <span style={{ display: 'block', fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 3 }}>{c.co}</span>
                  <span style={{ display: 'block', fontSize: 10, color: COLORS.muted, marginBottom: 8 }}>{c.ind}</span>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Avatar initials={c.owner} color={c.ownerC} size={20} />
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
   3. Forecasting — KPIs + animated bar chart + stage table
   ============================================================ */
const FORECAST_WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
const FORECAST_COMMIT = [22, 26, 30, 28, 34, 38, 42, 48]
const FORECAST_BEST = [34, 38, 44, 46, 52, 58, 64, 72]

export function ForecastChartMockup() {
  const peak = Math.max(...FORECAST_BEST)
  return (
    <Frame title="NNC Sales CRM · Forecast" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Committed" value="₹1.43Cr" tone={COLORS.green} delta="82% of quota" />
        <Kpi label="Best Case" value="₹2.12Cr" tone={COLORS.navy} delta="+₹69L upside" />
        <Kpi label="Pipeline" value="₹2.4Cr" tone={COLORS.navyDeep} delta="184 open deals" />
      </div>
      <div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 12, padding: '12px 14px', background: '#fff', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink }}>8-Week Forecast · Q4</div>
          <div style={{ display: 'flex', gap: 10, fontSize: 9, color: COLORS.muted }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 8, height: 8, background: COLORS.navy, borderRadius: 2 }} />Committed
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 8, height: 8, background: `${COLORS.navy}44`, borderRadius: 2 }} />Best case
            </span>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 10, paddingBottom: 18, position: 'relative', minHeight: 0 }}>
          {FORECAST_WEEKS.map((week, i) => {
            const bestH = (FORECAST_BEST[i] / peak) * 95
            const commitH = (FORECAST_COMMIT[i] / peak) * 95
            return (
              <div key={week} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', position: 'relative' }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', position: 'relative' }}>
                  <div className={anim.bar} style={{
                    width: '100%', height: `${bestH}%`,
                    background: `${COLORS.navy}33`, borderRadius: 4,
                    animationDelay: `${i * 60}ms`,
                  }} />
                  <div className={anim.bar} style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    height: `${commitH}%`, background: COLORS.navy, borderRadius: 4,
                    animationDelay: `${i * 60 + 100}ms`,
                  }} />
                </div>
                <span style={{ fontSize: 9, color: COLORS.muted, textAlign: 'center', marginTop: 4 }}>{week}</span>
              </div>
            )
          })}
        </div>
      </div>
    </Frame>
  )
}

/* ============================================================
   4. WhatsApp Selling — deal panel + chat split, muted theme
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
    <Frame title="NNC Sales CRM · Deal + WhatsApp" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Active Chats" value="42" tone={COLORS.wa} />
        <Kpi label="Avg Response" value="4m" tone={COLORS.green} />
        <Kpi label="Open Deals" value="28" tone={COLORS.navy} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 12, flex: 1, minHeight: 0 }}>
        {/* Deal panel */}
        <div style={{ background: COLORS.paper, borderRadius: 10, padding: 14, border: `1px solid ${COLORS.line}`, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.3 }}>Deal</div>
            <SoftPill color={COLORS.purple} label="Negotiating" dense />
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.ink, marginTop: 4, marginBottom: 10 }}>ABC Logistics</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { k: 'Value', v: '₹5.2L' },
              { k: 'Owner', v: 'Sneha P.' },
              { k: 'Expected Close', v: 'Dec 20' },
              { k: 'Stage Age', v: '12 days' },
            ].map((r) => (
              <div key={r.k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                <span style={{ color: COLORS.muted }}>{r.k}</span>
                <span style={{ fontWeight: 600, color: COLORS.ink }}>{r.v}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${COLORS.line}` }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.3, marginBottom: 6 }}>Next Actions</div>
            <div style={{ fontSize: 11, color: COLORS.ink, lineHeight: 1.5 }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'start' }}>
                <span style={{ color: COLORS.green, fontWeight: 700 }}>✓</span>
                <span>Quote shared on WhatsApp</span>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'start', marginTop: 4 }}>
                <span style={{ color: COLORS.amber, fontWeight: 700 }}>○</span>
                <span>Follow up today 4pm</span>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp conversation */}
        <div style={{
          background: '#ece5dd', borderRadius: 10, padding: 10,
          backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4) 1px, transparent 1px), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          border: `1px solid ${COLORS.line}`,
          display: 'flex', flexDirection: 'column',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#075e54', color: '#fff',
            margin: '-10px -10px 10px', padding: '8px 12px',
            borderRadius: '10px 10px 0 0',
          }}>
            <span style={{
              width: 24, height: 24, borderRadius: '50%', background: '#ffffff33',
              fontSize: 10, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>AL</span>
            <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <span style={{ fontSize: 12, fontWeight: 600 }}>ABC Logistics</span>
              <span style={{ fontSize: 9, opacity: 0.8 }}>online · linked to deal</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, overflow: 'hidden' }}>
            {CHAT.map((m, i) => (
              <div key={i} className={anim.chatBubble} style={{
                display: 'flex',
                justifyContent: m.from === 'me' ? 'flex-end' : 'flex-start',
                animationDelay: `${400 + i * 350}ms`,
              }}>
                <div style={{
                  background: m.from === 'me' ? COLORS.waBubble : '#fff',
                  borderRadius: 8, padding: '6px 9px', maxWidth: '82%',
                  boxShadow: '0 1px 1px rgba(0,0,0,0.08)',
                  fontSize: 11, color: COLORS.ink, lineHeight: 1.35,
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
            <div className={anim.chatBubble} style={{
              display: 'flex', justifyContent: 'flex-start',
              animationDelay: `${400 + CHAT.length * 350}ms`,
            }}>
              <div style={{
                background: '#fff', borderRadius: 8, padding: '7px 10px',
                boxShadow: '0 1px 1px rgba(0,0,0,0.08)',
              }}>
                <span className={anim.typingDots} aria-label="typing">
                  <span /><span /><span />
                </span>
              </div>
            </div>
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
