// SVG-style dashboard mockups for the Manufacturing CRM keyword pages.
// Pattern mirrors SalesMockups.jsx — a shared Frame component with window
// chrome, four tab-sized mockups (enquiries, orders, dispatch, billing)
// and one hero-sized full dashboard.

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
  red: '#ef4444',
  purple: '#a855f7',
}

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
        <span style={{ marginLeft: 6, fontSize: 12, color: COLORS.muted, fontWeight: 500 }}>{title}</span>
        {badge && (
          <span className={anim.liveBadge} style={{
            marginLeft: 'auto',
            fontSize: 10,
            fontWeight: 600,
            color: '#fff',
            background: COLORS.navy,
            padding: '3px 10px',
            borderRadius: 999,
            letterSpacing: 0.3,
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

/* ============================================================
   1. Enquiries & Quotes — inbox-style list with source + quote status
   ============================================================ */
const ENQ_SOURCES = {
  WhatsApp: COLORS.wa,
  IndiaMART: '#ff7d1a',
  'Trade Show': COLORS.purple,
  Web: COLORS.navy,
}
const QUOTE_STATUS = {
  Negotiating: COLORS.amber,
  Approved: COLORS.green,
  Sent: COLORS.navy,
  Viewed: COLORS.purple,
}
const ENQUIRIES = [
  { co: 'Shah Industries', person: 'R. Shah', src: 'WhatsApp', value: '₹4.8L', status: 'Negotiating' },
  { co: 'Patel Fabricators', person: 'J. Patel', src: 'IndiaMART', value: '₹2.3L', status: 'Sent' },
  { co: 'Kumar Engineering', person: 'A. Kumar', src: 'Trade Show', value: '₹12.1L', status: 'Viewed' },
  { co: 'NSK Metals', person: 'S. Nair', src: 'Web', value: '₹1.6L', status: 'Approved' },
  { co: 'Agarwal Dies', person: 'V. Agarwal', src: 'WhatsApp', value: '₹7.9L', status: 'Sent' },
]

function EnquiriesQuotesMockup() {
  return (
    <Frame title="Enquiries & Quotes — This Week" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="New Enquiries" value="24" tone={COLORS.navy} />
        <Kpi label="Pending Quotes" value="11" tone={COLORS.amber} />
        <Kpi label="Won This Week" value="₹28.5L" tone={COLORS.green} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {ENQUIRIES.map((e, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 0.9fr 0.8fr 0.9fr',
            alignItems: 'center',
            gap: 10,
            padding: '10px 12px',
            background: i === 0 ? '#eff6ff' : '#fff',
            border: `1px solid ${i === 0 ? '#bfdbfe' : COLORS.line}`,
            borderRadius: 10,
            fontSize: 12,
          }}>
            <div>
              <div style={{ fontWeight: 600, color: COLORS.ink }}>{e.co}</div>
              <div style={{ fontSize: 10, color: COLORS.muted }}>{e.person}</div>
            </div>
            <Pill color={ENQ_SOURCES[e.src]} label={e.src} />
            <div style={{ fontWeight: 700, color: COLORS.ink }}>{e.value}</div>
            <Pill color={QUOTE_STATUS[e.status]} label={e.status} solid />
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   2. Order Management — orders with production stages
   ============================================================ */
const PRODUCTION_STAGES = ['Received', 'In Production', 'QC', 'Ready', 'Dispatched']
const ORDERS = [
  { id: 'ORD-2041', co: 'Shah Industries', stage: 2, value: '₹4.8L', eta: 'Tue' },
  { id: 'ORD-2039', co: 'NSK Metals', stage: 4, value: '₹1.6L', eta: 'Done' },
  { id: 'ORD-2037', co: 'Patel Fabricators', stage: 1, value: '₹2.3L', eta: 'Fri' },
  { id: 'ORD-2033', co: 'Kumar Engineering', stage: 3, value: '₹12.1L', eta: 'Thu' },
]

function OrderManagementMockup() {
  return (
    <Frame title="Order Management — Active Orders" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Active Orders" value="18" tone={COLORS.navy} />
        <Kpi label="At Risk" value="3" tone={COLORS.red} />
        <Kpi label="Pipeline Value" value="₹42L" tone={COLORS.green} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        {ORDERS.map((o, i) => (
          <div key={i} style={{
            padding: 12,
            border: `1px solid ${COLORS.line}`,
            borderRadius: 10,
            fontSize: 12,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div>
                <span style={{ fontWeight: 700, color: COLORS.ink }}>{o.id}</span>
                <span style={{ color: COLORS.muted, marginLeft: 8 }}>· {o.co}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: COLORS.ink }}>{o.value}</span>
                <span style={{ fontSize: 10, color: COLORS.muted }}>ETA {o.eta}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {PRODUCTION_STAGES.map((s, si) => (
                <div key={si} style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 3,
                  background: si <= o.stage ? COLORS.navy : COLORS.line,
                }} />
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 9, color: COLORS.muted }}>
              {PRODUCTION_STAGES.map((s, si) => (
                <span key={si} style={{ color: si === o.stage ? COLORS.navy : COLORS.muted, fontWeight: si === o.stage ? 600 : 400 }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   3. Dispatch Tracking — dispatch list with transporter + LR
   ============================================================ */
const DISPATCH_STATUS = {
  'In Transit': COLORS.amber,
  Delivered: COLORS.green,
  Loading: COLORS.navy,
}
const DISPATCHES = [
  { lr: 'LR-45821', co: 'NSK Metals', tpt: 'VRL Logistics', status: 'Delivered', city: 'Pune' },
  { lr: 'LR-45816', co: 'Shah Industries', tpt: 'TCI Freight', status: 'In Transit', city: 'Ahmedabad' },
  { lr: 'LR-45809', co: 'Patel Fabricators', tpt: 'Blue Dart', status: 'Loading', city: 'Surat' },
  { lr: 'LR-45803', co: 'Kumar Engineering', tpt: 'Safexpress', status: 'In Transit', city: 'Hyderabad' },
]

function DispatchTrackingMockup() {
  return (
    <Frame title="Dispatch Tracking — This Week" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Dispatched Today" value="7" tone={COLORS.navy} />
        <Kpi label="In Transit" value="14" tone={COLORS.amber} />
        <Kpi label="Delivered" value="42" tone={COLORS.green} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {DISPATCHES.map((d, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.3fr 1.2fr 0.9fr 1fr',
            alignItems: 'center',
            gap: 10,
            padding: '10px 12px',
            background: '#fff',
            border: `1px solid ${COLORS.line}`,
            borderRadius: 10,
            fontSize: 12,
          }}>
            <div style={{ fontWeight: 700, color: COLORS.navy, fontSize: 11 }}>{d.lr}</div>
            <div style={{ fontWeight: 600, color: COLORS.ink }}>{d.co}</div>
            <div style={{ color: COLORS.muted, fontSize: 11 }}>{d.tpt}</div>
            <div style={{ color: COLORS.muted, fontSize: 11 }}>→ {d.city}</div>
            <Pill color={DISPATCH_STATUS[d.status]} label={d.status} solid />
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   4. GST Billing — invoices with payment status
   ============================================================ */
const PAY_STATUS = {
  Paid: COLORS.green,
  Pending: COLORS.amber,
  Overdue: COLORS.red,
  Partial: COLORS.purple,
}
const INVOICES = [
  { inv: 'INV/26/482', co: 'Shah Industries', value: '₹4,82,000', gst: '₹86,760', status: 'Paid' },
  { inv: 'INV/26/481', co: 'NSK Metals', value: '₹1,65,000', gst: '₹29,700', status: 'Paid' },
  { inv: 'INV/26/478', co: 'Kumar Engineering', value: '₹12,10,000', gst: '₹2,17,800', status: 'Partial' },
  { inv: 'INV/26/475', co: 'Patel Fabricators', value: '₹2,36,000', gst: '₹42,480', status: 'Pending' },
  { inv: 'INV/26/471', co: 'Agarwal Dies', value: '₹7,92,000', gst: '₹1,42,560', status: 'Overdue' },
]

function GstBillingMockup() {
  return (
    <Frame title="GST Billing — December" badge="GSTR-1 Ready">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Invoiced MTD" value="₹48.2L" tone={COLORS.navy} />
        <Kpi label="Collected" value="₹31.4L" tone={COLORS.green} />
        <Kpi label="Outstanding" value="₹16.8L" tone={COLORS.amber} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {INVOICES.map((inv, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.3fr 1fr 0.8fr 0.9fr',
            alignItems: 'center',
            gap: 10,
            padding: '10px 12px',
            background: '#fff',
            border: `1px solid ${COLORS.line}`,
            borderRadius: 10,
            fontSize: 12,
          }}>
            <div style={{ fontWeight: 700, color: COLORS.navy, fontSize: 11 }}>{inv.inv}</div>
            <div style={{ fontWeight: 600, color: COLORS.ink }}>{inv.co}</div>
            <div style={{ fontWeight: 700, color: COLORS.ink }}>{inv.value}</div>
            <div style={{ color: COLORS.muted, fontSize: 11 }}>+{inv.gst}</div>
            <Pill color={PAY_STATUS[inv.status]} label={inv.status} solid />
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   5. Hero Dashboard — full overview for hero media slot
   ============================================================ */
function ManufacturingDashboard() {
  return (
    <Frame title="Manufacturing CRM · Factory Dashboard" badge="LIVE">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Kpi label="Enquiries · Week" value="24" tone={COLORS.navy} />
        <Kpi label="Active Orders" value="18" tone={COLORS.amber} />
        <Kpi label="Dispatched" value="42" tone={COLORS.green} />
        <Kpi label="Collected" value="₹31.4L" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 12, flex: 1 }}>
        <div style={{
          border: `1px solid ${COLORS.line}`,
          borderRadius: 12,
          padding: 12,
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>
            Monthly Revenue Trend
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 4, minHeight: 0 }}>
            {(() => {
              const bars = [62, 48, 71, 55, 83, 69, 92, 78, 88, 95, 102, 118]
              const peak = Math.max(...bars)
              return bars.map((h, i) => (
                <div key={i} className={anim.bar} style={{
                  flex: 1,
                  height: `${(h / peak) * 95}%`,
                  background: i === 11 ? COLORS.navy : i >= 9 ? COLORS.navyDeep : COLORS.line,
                  borderRadius: 4,
                  opacity: i === 11 ? 1 : 0.85,
                  animationDelay: `${i * 45}ms`,
                }} />
              ))
            })()}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: COLORS.muted, marginTop: 6 }}>
            <span>Jan</span><span>Dec</span>
          </div>
        </div>
        <div style={{
          border: `1px solid ${COLORS.line}`,
          borderRadius: 12,
          padding: 12,
          background: '#fff',
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>
            Order Pipeline
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: 'Received', value: 12, color: COLORS.navy },
              { label: 'In Production', value: 8, color: COLORS.amber },
              { label: 'QC', value: 3, color: COLORS.purple },
              { label: 'Ready to Ship', value: 5, color: COLORS.green },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 3 }}>
                  <span style={{ color: COLORS.muted }}>{s.label}</span>
                  <span style={{ color: COLORS.ink, fontWeight: 700 }}>{s.value}</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: COLORS.line, overflow: 'hidden' }}>
                  <div className={anim.pipelineBar} style={{ width: `${(s.value / 12) * 100}%`, height: '100%', background: s.color, borderRadius: 3, animationDelay: `${300 + i * 120}ms` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  )
}

/* ============================================================
   Helpers
   ============================================================ */
function Kpi({ label, value, tone }) {
  return (
    <div style={{
      flex: 1,
      padding: '10px 12px',
      background: '#fff',
      border: `1px solid ${COLORS.line}`,
      borderRadius: 10,
    }}>
      <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: 0.3, textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: tone || COLORS.ink, marginTop: 2 }}>
        <AnimatedNumber>{value}</AnimatedNumber>
      </div>
    </div>
  )
}

function Pill({ color, label }) {
  // Professional soft-pill style used everywhere. Tinted background + colored
  // text + small accent dot. No saturated solids — keeps the dashboard readable
  // without pulling the eye.
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 10,
      fontWeight: 600,
      padding: '3px 8px',
      borderRadius: 6,
      color,
      background: `${color}14`,
      whiteSpace: 'nowrap',
      width: 'fit-content',
      letterSpacing: 0.1,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: color }} />
      {label}
    </span>
  )
}

export const MANUFACTURING_MOCKUPS = {
  manufacturingEnquiries: EnquiriesQuotesMockup,
  manufacturingOrders: OrderManagementMockup,
  manufacturingDispatch: DispatchTrackingMockup,
  manufacturingBilling: GstBillingMockup,
  manufacturingDashboard: ManufacturingDashboard,
}
