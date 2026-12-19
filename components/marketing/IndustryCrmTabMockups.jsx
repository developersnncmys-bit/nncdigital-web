// SVG-style tab mockups for the 6 non-manufacturing CRM-by-Industry pages.
// 24 mockups total (6 industries × 4 tabs). Each mockup is a Frame with KPIs
// + a list of representative rows. Rendered via FeatureTabs `media: { type:
// 'component', name: '...' }` wiring.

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
  teal: '#14b8a6',
  pink: '#ec4899',
  orange: '#ff7d1a',
}

/* ============================================================
   Shared primitives
   ============================================================ */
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

function Kpi({ label, value, tone }) {
  return (
    <div style={{
      flex: 1, padding: '10px 12px', background: '#fff',
      border: `1px solid ${COLORS.line}`, borderRadius: 10,
    }}>
      <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: 0.3, textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: tone || COLORS.ink, marginTop: 2 }}>
        <AnimatedNumber>{value}</AnimatedNumber>
      </div>
    </div>
  )
}

function KpiRow({ kpis }) {
  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
      {kpis.map((k, i) => <Kpi key={i} {...k} />)}
    </div>
  )
}

function Pill({ color, label }) {
  // Professional soft-pill style. Tinted background + colored text + small
  // accent dot. No saturated solids — keeps the dashboard readable without
  // pulling the eye.
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 6,
      color,
      background: `${color}14`,
      whiteSpace: 'nowrap', width: 'fit-content', letterSpacing: 0.1,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: color }} />
      {label}
    </span>
  )
}

// Rows renderer — each row is an array of cells. Cell can be:
//  - string (rendered as text)
//  - { title, sub } (two-line text)
//  - { pill, color } (colored pill)
//  - { pillSolid, color } (solid pill)
//  - { strong } (bolder text, used for values)
function RowList({ cols, rows, firstHighlight }) {
  const gridTemplate = cols.join(' ')
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
      {rows.map((row, i) => (
        <div key={i} style={{
          display: 'grid',
          gridTemplateColumns: gridTemplate,
          alignItems: 'center',
          gap: 10,
          padding: '10px 12px',
          background: i === 0 && firstHighlight ? '#eff6ff' : '#fff',
          border: `1px solid ${i === 0 && firstHighlight ? '#bfdbfe' : COLORS.line}`,
          borderRadius: 10,
          fontSize: 12,
        }}>
          {row.map((cell, ci) => <Cell key={ci} cell={cell} />)}
        </div>
      ))}
    </div>
  )
}

function Cell({ cell }) {
  if (cell == null) return <span />
  if (typeof cell === 'string') return <div style={{ color: COLORS.ink }}>{cell}</div>
  if (cell.title) return (
    <div>
      <div style={{ fontWeight: 600, color: COLORS.ink }}>{cell.title}</div>
      {cell.sub && <div style={{ fontSize: 10, color: COLORS.muted }}>{cell.sub}</div>}
    </div>
  )
  if (cell.pill) return <Pill color={cell.color} label={cell.pill} />
  if (cell.pillSolid) return <Pill color={cell.color} label={cell.pillSolid} solid />
  if (cell.strong) return <div style={{ fontWeight: 700, color: cell.color || COLORS.ink }}>{cell.strong}</div>
  if (cell.id) return <div style={{ fontWeight: 700, color: COLORS.navy, fontSize: 11 }}>{cell.id}</div>
  return <span />
}

/* ============================================================
   SALES TEAMS (4 tabs)
   ============================================================ */
function SalesLeadCapture() {
  return (
    <Frame title="Lead Inbox — This Week" badge="Live">
      <KpiRow kpis={[
        { label: 'New Leads', value: '186', tone: COLORS.navy },
        { label: 'Hot Leads', value: '38', tone: COLORS.red },
        { label: 'Pipeline Value', value: '₹2.4Cr', tone: COLORS.green },
      ]} />
      <RowList cols={['1.6fr', '0.9fr', '0.8fr', '0.9fr']} firstHighlight rows={[
        [{ title: 'Ashok Electronics', sub: 'A. Kumar · Delhi' }, { pill: 'WhatsApp', color: COLORS.wa }, { strong: '₹8.4L' }, { pillSolid: 'Hot', color: COLORS.red }],
        [{ title: 'Priya Textiles', sub: 'P. Sharma · Mumbai' }, { pill: 'Web Form', color: COLORS.navy }, { strong: '₹3.2L' }, { pillSolid: 'Qualified', color: COLORS.amber }],
        [{ title: 'Metro Logistics', sub: 'R. Verma · Pune' }, { pill: 'Google Ads', color: COLORS.purple }, { strong: '₹12.6L' }, { pillSolid: 'Hot', color: COLORS.red }],
        [{ title: 'Zenith Foods', sub: 'S. Nair · Bengaluru' }, { pill: 'Phone Call', color: COLORS.amber }, { strong: '₹2.1L' }, { pillSolid: 'Warm', color: COLORS.amber }],
        [{ title: 'Crown Pharma', sub: 'V. Agarwal · Chennai' }, { pill: 'WhatsApp', color: COLORS.wa }, { strong: '₹6.8L' }, { pillSolid: 'Hot', color: COLORS.red }],
      ]} />
    </Frame>
  )
}

function SalesPipeline() {
  return (
    <Frame title="Sales Pipeline — Active Deals" badge="Live">
      <KpiRow kpis={[
        { label: 'Open Deals', value: '124', tone: COLORS.navy },
        { label: 'Pipeline Value', value: '₹2.4Cr', tone: COLORS.green },
        { label: 'Win Rate · 90d', value: '38%', tone: COLORS.navyDeep },
      ]} />
      <RowList cols={['1.5fr', '1fr', '0.8fr', '0.8fr']} rows={[
        [{ title: 'Crown Pharma', sub: 'Rahul · Enterprise' }, { pillSolid: 'Verbal Yes', color: COLORS.green }, { strong: '₹18L' }, { pill: '92d', color: COLORS.muted }],
        [{ title: 'Metro Logistics', sub: 'Priya · SMB' }, { pillSolid: 'Negotiating', color: COLORS.purple }, { strong: '₹12.6L' }, { pill: '48d', color: COLORS.muted }],
        [{ title: 'Ashok Electronics', sub: 'Rahul · SMB' }, { pillSolid: 'Demo Done', color: COLORS.amber }, { strong: '₹8.4L' }, { pill: '21d', color: COLORS.muted }],
        [{ title: 'Zenith Foods', sub: 'Priya · SMB' }, { pillSolid: 'Qualified', color: COLORS.navy }, { strong: '₹2.1L' }, { pill: '7d', color: COLORS.muted }],
        [{ title: 'Priya Textiles', sub: 'Rahul · SMB' }, { pillSolid: 'Qualified', color: COLORS.navy }, { strong: '₹3.2L' }, { pill: '4d', color: COLORS.muted }],
      ]} />
    </Frame>
  )
}

function SalesForecast() {
  return (
    <Frame title="Forecast — November" badge="Live">
      <KpiRow kpis={[
        { label: 'Target', value: '₹1.2Cr', tone: COLORS.muted },
        { label: 'Committed', value: '₹94L', tone: COLORS.green },
        { label: 'Best Case', value: '₹1.38Cr', tone: COLORS.navy },
      ]} />
      <RowList cols={['1.3fr', '1fr', '0.8fr', '1fr']} rows={[
        ['Verbal Yes (80%)', { strong: '₹18L' }, { pill: '2 deals', color: COLORS.muted }, { strong: '₹14.4L', color: COLORS.green }],
        ['PO Received (95%)', { strong: '₹42L' }, { pill: '4 deals', color: COLORS.muted }, { strong: '₹39.9L', color: COLORS.green }],
        ['Negotiating (50%)', { strong: '₹36L' }, { pill: '5 deals', color: COLORS.muted }, { strong: '₹18L', color: COLORS.amber }],
        ['Demo Done (30%)', { strong: '₹58L' }, { pill: '8 deals', color: COLORS.muted }, { strong: '₹17.4L', color: COLORS.purple }],
        ['Qualified (10%)', { strong: '₹42L' }, { pill: '18 deals', color: COLORS.muted }, { strong: '₹4.2L', color: COLORS.navy }],
      ]} />
    </Frame>
  )
}

function SalesWhatsApp() {
  return (
    <Frame title="WhatsApp Inbox — Active Chats" badge="Live">
      <KpiRow kpis={[
        { label: 'Active Chats', value: '42', tone: COLORS.wa },
        { label: 'Avg Response', value: '4m', tone: COLORS.green },
        { label: 'Open Deals', value: '28', tone: COLORS.navy },
      ]} />
      <RowList cols={['1.3fr', '2fr', '0.6fr', '0.7fr']} firstHighlight rows={[
        [{ title: 'A. Kumar', sub: 'Ashok Electronics' }, 'Can you share the GST invoice?', { pill: '2m', color: COLORS.green }, { pillSolid: 'Open', color: COLORS.navy }],
        [{ title: 'P. Sharma', sub: 'Priya Textiles' }, 'Please send the quote PDF', { pill: '18m', color: COLORS.amber }, { pillSolid: 'Open', color: COLORS.navy }],
        [{ title: 'R. Verma', sub: 'Metro Logistics' }, 'Approved. Please proceed with order.', { pill: '1h', color: COLORS.muted }, { pillSolid: 'Won', color: COLORS.green }],
        [{ title: 'S. Nair', sub: 'Zenith Foods' }, 'Sharing requirements now…', { pill: '3h', color: COLORS.muted }, { pillSolid: 'Open', color: COLORS.navy }],
        [{ title: 'V. Agarwal', sub: 'Crown Pharma' }, 'When can we schedule the demo?', { pill: '5h', color: COLORS.muted }, { pillSolid: 'Open', color: COLORS.navy }],
      ]} />
    </Frame>
  )
}

/* ============================================================
   SERVICE BUSINESSES (4 tabs)
   ============================================================ */
function ServiceBookings() {
  return (
    <Frame title="Bookings Calendar — Today" badge="Live">
      <KpiRow kpis={[
        { label: 'Today', value: '28', tone: COLORS.navy },
        { label: 'Tomorrow', value: '22', tone: COLORS.amber },
        { label: 'This Week', value: '142', tone: COLORS.green },
      ]} />
      <RowList cols={['0.7fr', '1.5fr', '1.3fr', '0.9fr']} firstHighlight rows={[
        [{ strong: '10:00', color: COLORS.navy }, { title: 'Mrs. S. Reddy', sub: 'Priya · 60 min' }, 'Hair Spa + Keratin', { pillSolid: 'Confirmed', color: COLORS.green }],
        [{ strong: '11:30', color: COLORS.navy }, { title: 'Mr. R. Shah', sub: 'Anil · 45 min' }, 'Beard Styling', { pillSolid: 'Confirmed', color: COLORS.green }],
        [{ strong: '13:00', color: COLORS.navy }, { title: 'Ms. K. Desai', sub: 'Priya · 90 min' }, 'Facial + Threading', { pillSolid: 'Walk-in', color: COLORS.amber }],
        [{ strong: '15:30', color: COLORS.navy }, { title: 'Mrs. A. Iyer', sub: 'Anil · 30 min' }, 'Manicure', { pillSolid: 'Confirmed', color: COLORS.green }],
        [{ strong: '17:00', color: COLORS.navy }, { title: 'Mr. P. Mehta', sub: 'Priya · 60 min' }, 'Hair Cut + Beard', { pillSolid: 'Pending', color: COLORS.amber }],
      ]} />
    </Frame>
  )
}

function ServiceJobs() {
  return (
    <Frame title="Job Cards — Active" badge="Live">
      <KpiRow kpis={[
        { label: 'Scheduled', value: '18', tone: COLORS.navy },
        { label: 'In Progress', value: '14', tone: COLORS.amber },
        { label: 'Completed Today', value: '22', tone: COLORS.green },
      ]} />
      <RowList cols={['0.9fr', '1.3fr', '1.2fr', '0.8fr']} rows={[
        [{ id: 'JOB-2041' }, { title: 'Mrs. S. Reddy', sub: 'Priya' }, 'Hair Spa + Keratin', { pillSolid: 'In Progress', color: COLORS.amber }],
        [{ id: 'JOB-2040' }, { title: 'Mr. R. Shah', sub: 'Anil' }, 'Beard Styling', { pillSolid: 'In Progress', color: COLORS.amber }],
        [{ id: 'JOB-2039' }, { title: 'Ms. K. Desai', sub: 'Priya' }, 'Facial + Threading', { pillSolid: 'Done', color: COLORS.green }],
        [{ id: 'JOB-2038' }, { title: 'Mrs. A. Iyer', sub: 'Anil' }, 'Manicure', { pillSolid: 'Billing', color: COLORS.purple }],
        [{ id: 'JOB-2037' }, { title: 'Mr. P. Mehta', sub: 'Priya' }, 'Hair Cut + Beard', { pillSolid: 'Done', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

function ServiceBilling() {
  return (
    <Frame title="GST Billing — December" badge="Live">
      <KpiRow kpis={[
        { label: 'Invoiced MTD', value: '₹8.4L', tone: COLORS.navy },
        { label: 'Collected', value: '₹7.2L', tone: COLORS.green },
        { label: 'Outstanding', value: '₹1.2L', tone: COLORS.amber },
      ]} />
      <RowList cols={['1fr', '1.3fr', '1fr', '0.9fr']} rows={[
        [{ id: 'INV/26/482' }, { title: 'Mrs. S. Reddy', sub: 'Hair Spa' }, { strong: '₹4,800' }, { pillSolid: 'Paid · UPI', color: COLORS.green }],
        [{ id: 'INV/26/481' }, { title: 'Mr. R. Shah', sub: 'Beard' }, { strong: '₹650' }, { pillSolid: 'Paid · Cash', color: COLORS.green }],
        [{ id: 'INV/26/480' }, { title: 'Ms. K. Desai', sub: 'Facial' }, { strong: '₹2,200' }, { pillSolid: 'Paid · UPI', color: COLORS.green }],
        [{ id: 'INV/26/479' }, { title: 'Mrs. A. Iyer', sub: 'Manicure' }, { strong: '₹850' }, { pillSolid: 'Pending', color: COLORS.amber }],
        [{ id: 'INV/26/478' }, { title: 'Mr. P. Mehta', sub: 'Hair + Beard' }, { strong: '₹1,100' }, { pillSolid: 'Paid · Card', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

function ServiceRetention() {
  return (
    <Frame title="Customer Segments — Retention" badge="Live">
      <KpiRow kpis={[
        { label: 'VIP (10+ visits)', value: '142', tone: COLORS.green },
        { label: 'At Risk (60d)', value: '38', tone: COLORS.amber },
        { label: 'Dormant (90d+)', value: '94', tone: COLORS.red },
      ]} />
      <RowList cols={['1.4fr', '0.9fr', '1fr', '0.9fr']} rows={[
        [{ title: 'Mrs. S. Reddy', sub: '14 visits · ₹28,400' }, { pill: 'VIP', color: COLORS.green }, '8 days ago', { pillSolid: 'Active', color: COLORS.green }],
        [{ title: 'Mr. R. Shah', sub: '22 visits · ₹18,200' }, { pill: 'VIP', color: COLORS.green }, '4 days ago', { pillSolid: 'Active', color: COLORS.green }],
        [{ title: 'Ms. K. Desai', sub: '6 visits · ₹12,800' }, { pill: 'Regular', color: COLORS.navy }, '62 days ago', { pillSolid: 'At Risk', color: COLORS.amber }],
        [{ title: 'Mrs. A. Iyer', sub: '11 visits · ₹24,600' }, { pill: 'VIP', color: COLORS.green }, '98 days ago', { pillSolid: 'Dormant', color: COLORS.red }],
        [{ title: 'Mr. P. Mehta', sub: '4 visits · ₹5,400' }, { pill: 'New', color: COLORS.purple }, '12 days ago', { pillSolid: 'Active', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

/* ============================================================
   RETAIL & DISTRIBUTION (4 tabs)
   ============================================================ */
function RetailDealers() {
  return (
    <Frame title="Dealer Accounts — Active" badge="Live">
      <KpiRow kpis={[
        { label: 'Active Dealers', value: '142', tone: COLORS.navy },
        { label: 'Credit Limit Used', value: '68%', tone: COLORS.amber },
        { label: 'Outstanding', value: '₹28.6L', tone: COLORS.red },
      ]} />
      <RowList cols={['1.5fr', '0.9fr', '1fr', '1fr']} firstHighlight rows={[
        [{ title: 'Shah Enterprises', sub: 'Mumbai · 8 yrs' }, 'West Zone', { strong: '₹8.4L / ₹12L' }, { pillSolid: 'Overdue', color: COLORS.red }],
        [{ title: 'Kumar & Sons', sub: 'Delhi · 4 yrs' }, 'North Zone', { strong: '₹3.2L / ₹8L' }, { pillSolid: 'Current', color: COLORS.green }],
        [{ title: 'Patel Traders', sub: 'Surat · 6 yrs' }, 'West Zone', { strong: '₹5.8L / ₹10L' }, { pillSolid: 'Current', color: COLORS.green }],
        [{ title: 'Reddy Distributors', sub: 'Hyderabad · 3 yrs' }, 'South Zone', { strong: '₹4.6L / ₹6L' }, { pillSolid: 'Near Limit', color: COLORS.amber }],
        [{ title: 'Nair Wholesale', sub: 'Kochi · 2 yrs' }, 'South Zone', { strong: '₹2.1L / ₹5L' }, { pillSolid: 'Current', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

function RetailOrders() {
  return (
    <Frame title="Active Orders — This Week" badge="Live">
      <KpiRow kpis={[
        { label: 'Pending', value: '38', tone: COLORS.navy },
        { label: 'Scheduled', value: '24', tone: COLORS.amber },
        { label: 'At Risk', value: '6', tone: COLORS.red },
      ]} />
      <RowList cols={['0.9fr', '1.4fr', '0.9fr', '1fr']} rows={[
        [{ id: 'ORD-4821' }, { title: 'Shah Enterprises', sub: 'Mumbai' }, { strong: '₹4.8L' }, { pillSolid: 'Dispatched', color: COLORS.green }],
        [{ id: 'ORD-4820' }, { title: 'Kumar & Sons', sub: 'Delhi' }, { strong: '₹2.3L' }, { pillSolid: 'Processing', color: COLORS.amber }],
        [{ id: 'ORD-4819' }, { title: 'Patel Traders', sub: 'Surat' }, { strong: '₹6.1L' }, { pillSolid: 'Scheduled', color: COLORS.navy }],
        [{ id: 'ORD-4818' }, { title: 'Reddy Distributors', sub: 'Hyderabad' }, { strong: '₹3.8L' }, { pillSolid: 'At Risk', color: COLORS.red }],
        [{ id: 'ORD-4817' }, { title: 'Nair Wholesale', sub: 'Kochi' }, { strong: '₹1.9L' }, { pillSolid: 'Dispatched', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

function RetailDelivery() {
  return (
    <Frame title="Dispatch Tracking — This Week" badge="Live">
      <KpiRow kpis={[
        { label: 'Dispatched Today', value: '7', tone: COLORS.navy },
        { label: 'In Transit', value: '18', tone: COLORS.amber },
        { label: 'Delivered', value: '42', tone: COLORS.green },
      ]} />
      <RowList cols={['0.9fr', '1.4fr', '1.1fr', '0.9fr']} rows={[
        [{ id: 'LR-45821' }, { title: 'Shah Enterprises', sub: 'VRL · Mumbai' }, 'ETA: Today 4pm', { pillSolid: 'Out for Delivery', color: COLORS.amber }],
        [{ id: 'LR-45820' }, { title: 'Kumar & Sons', sub: 'TCI · Delhi' }, 'Delivered 11:40am', { pillSolid: 'Delivered', color: COLORS.green }],
        [{ id: 'LR-45819' }, { title: 'Patel Traders', sub: 'Safexpress · Surat' }, 'ETA: Tomorrow', { pillSolid: 'In Transit', color: COLORS.amber }],
        [{ id: 'LR-45818' }, { title: 'Reddy Distributors', sub: 'Blue Dart · Hyd' }, 'ETA: 3 days', { pillSolid: 'In Transit', color: COLORS.amber }],
        [{ id: 'LR-45817' }, { title: 'Nair Wholesale', sub: 'Delhivery · Kochi' }, 'Loading', { pillSolid: 'Dispatched', color: COLORS.navy }],
      ]} />
    </Frame>
  )
}

function RetailCollections() {
  return (
    <Frame title="Collections Aging — December" badge="Live">
      <KpiRow kpis={[
        { label: 'Total Outstanding', value: '₹28.6L', tone: COLORS.red },
        { label: '90+ Overdue', value: '₹6.2L', tone: COLORS.red },
        { label: 'Collected MTD', value: '₹22.4L', tone: COLORS.green },
      ]} />
      <RowList cols={['1.4fr', '1fr', '0.8fr', '0.9fr']} rows={[
        [{ title: 'Shah Enterprises', sub: 'Terms: 45 days' }, { strong: '₹8.4L' }, '68 days', { pillSolid: '61-90', color: COLORS.purple }],
        [{ title: 'Kumar & Sons', sub: 'Terms: 30 days' }, { strong: '₹3.2L' }, '22 days', { pillSolid: '0-30', color: COLORS.green }],
        [{ title: 'Patel Traders', sub: 'Terms: 60 days' }, { strong: '₹5.8L' }, '48 days', { pillSolid: '31-60', color: COLORS.amber }],
        [{ title: 'Reddy Distributors', sub: 'Terms: 30 days' }, { strong: '₹4.6L' }, '112 days', { pillSolid: '90+ Overdue', color: COLORS.red }],
        [{ title: 'Nair Wholesale', sub: 'Terms: 30 days' }, { strong: '₹2.1L' }, '12 days', { pillSolid: '0-30', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

/* ============================================================
   HEALTHCARE (4 tabs)
   ============================================================ */
function HealthEnquiries() {
  return (
    <Frame title="Patient Enquiries — This Week" badge="Live">
      <KpiRow kpis={[
        { label: 'New This Week', value: '186', tone: COLORS.navy },
        { label: 'Converted', value: '98', tone: COLORS.green },
        { label: 'Avg Response', value: '6m', tone: COLORS.teal },
      ]} />
      <RowList cols={['1.4fr', '0.9fr', '1fr', '0.9fr']} firstHighlight rows={[
        [{ title: 'Mr. A. Kumar', sub: 'Age 42 · Delhi' }, { pill: 'WhatsApp', color: COLORS.wa }, 'Cardiology Consult', { pillSolid: 'Hot', color: COLORS.red }],
        [{ title: 'Mrs. P. Sharma', sub: 'Age 36 · Mumbai' }, { pill: 'Web Form', color: COLORS.navy }, 'Dermatology', { pillSolid: 'Qualified', color: COLORS.amber }],
        [{ title: 'Mr. R. Verma', sub: 'Age 54 · Pune' }, { pill: 'Google Ads', color: COLORS.purple }, 'Orthopedic Consult', { pillSolid: 'Hot', color: COLORS.red }],
        [{ title: 'Mrs. S. Nair', sub: 'Age 28 · Bengaluru' }, { pill: 'Referral', color: COLORS.teal }, 'Gynaecology', { pillSolid: 'Booked', color: COLORS.green }],
        [{ title: 'Mr. V. Agarwal', sub: 'Age 48 · Chennai' }, { pill: 'WhatsApp', color: COLORS.wa }, 'Diabetes Care', { pillSolid: 'Warm', color: COLORS.amber }],
      ]} />
    </Frame>
  )
}

function HealthAppointments() {
  return (
    <Frame title="Today's Appointments" badge="Live">
      <KpiRow kpis={[
        { label: 'Today', value: '32', tone: COLORS.navy },
        { label: 'Checked In', value: '8', tone: COLORS.green },
        { label: 'No-Shows', value: '2', tone: COLORS.red },
      ]} />
      <RowList cols={['0.7fr', '1.5fr', '1.3fr', '0.9fr']} firstHighlight rows={[
        [{ strong: '09:30', color: COLORS.navy }, { title: 'Mr. A. Kumar', sub: 'New Patient' }, 'Dr. Mehta · Cardiology', { pillSolid: 'In Consult', color: COLORS.amber }],
        [{ strong: '10:00', color: COLORS.navy }, { title: 'Mrs. P. Sharma', sub: 'Follow-up' }, 'Dr. Iyer · Dermatology', { pillSolid: 'Checked In', color: COLORS.green }],
        [{ strong: '10:30', color: COLORS.navy }, { title: 'Mr. R. Verma', sub: 'New Patient' }, 'Dr. Rao · Orthopedic', { pillSolid: 'Scheduled', color: COLORS.navy }],
        [{ strong: '11:00', color: COLORS.navy }, { title: 'Mrs. S. Nair', sub: 'Follow-up' }, 'Dr. Reddy · Gynae', { pillSolid: 'Scheduled', color: COLORS.navy }],
        [{ strong: '11:30', color: COLORS.navy }, { title: 'Mr. V. Agarwal', sub: 'Follow-up' }, 'Dr. Mehta · Cardiology', { pillSolid: 'Scheduled', color: COLORS.navy }],
      ]} />
    </Frame>
  )
}

function HealthCommunication() {
  return (
    <Frame title="WhatsApp Communication — Today" badge="Live">
      <KpiRow kpis={[
        { label: 'Sent Today', value: '142', tone: COLORS.wa },
        { label: 'Reminders', value: '58', tone: COLORS.navy },
        { label: 'Replies', value: '86', tone: COLORS.green },
      ]} />
      <RowList cols={['1.3fr', '2fr', '0.7fr', '0.8fr']} firstHighlight rows={[
        [{ title: 'Mr. A. Kumar', sub: 'Mobile: *****4821' }, 'Appointment reminder · Tomorrow 10am', { pill: 'Sent', color: COLORS.navy }, { pillSolid: 'Delivered', color: COLORS.green }],
        [{ title: 'Mrs. P. Sharma', sub: 'Mobile: *****3652' }, 'Lab results attached', { pill: 'Sent', color: COLORS.navy }, { pillSolid: 'Read', color: COLORS.green }],
        [{ title: 'Mr. R. Verma', sub: 'Mobile: *****7194' }, 'Post-consult care instructions', { pill: 'Sent', color: COLORS.navy }, { pillSolid: 'Read', color: COLORS.green }],
        [{ title: 'Mrs. S. Nair', sub: 'Mobile: *****2648' }, 'Follow-up reminder · 15-day', { pill: 'Sent', color: COLORS.navy }, { pillSolid: 'Read', color: COLORS.green }],
        [{ title: 'Mr. V. Agarwal', sub: 'Mobile: *****9183' }, 'Prescription refill reminder', { pill: 'Sent', color: COLORS.navy }, { pillSolid: 'Delivered', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

function HealthBilling() {
  return (
    <Frame title="Billing & Records — December" badge="Live">
      <KpiRow kpis={[
        { label: 'Invoiced MTD', value: '₹14.2L', tone: COLORS.navy },
        { label: 'Insurance Claims', value: '42', tone: COLORS.purple },
        { label: 'Collected', value: '₹11.8L', tone: COLORS.green },
      ]} />
      <RowList cols={['0.9fr', '1.4fr', '1fr', '0.9fr']} rows={[
        [{ id: 'INV/26/482' }, { title: 'Mr. A. Kumar', sub: 'Cardiology Consult' }, { strong: '₹2,400' }, { pillSolid: 'Paid', color: COLORS.green }],
        [{ id: 'INV/26/481' }, { title: 'Mrs. P. Sharma', sub: 'Dermatology + Lab' }, { strong: '₹4,800' }, { pillSolid: 'Insurance', color: COLORS.purple }],
        [{ id: 'INV/26/480' }, { title: 'Mr. R. Verma', sub: 'Ortho Consult + X-Ray' }, { strong: '₹3,200' }, { pillSolid: 'Paid', color: COLORS.green }],
        [{ id: 'INV/26/479' }, { title: 'Mrs. S. Nair', sub: 'Gynae Follow-up' }, { strong: '₹1,200' }, { pillSolid: 'Pending', color: COLORS.amber }],
        [{ id: 'INV/26/478' }, { title: 'Mr. V. Agarwal', sub: 'Diabetes Panel' }, { strong: '₹5,400' }, { pillSolid: 'Insurance', color: COLORS.purple }],
      ]} />
    </Frame>
  )
}

/* ============================================================
   EDUCATION (4 tabs)
   ============================================================ */
function EduEnquiries() {
  return (
    <Frame title="Admission Enquiries — This Week" badge="Live">
      <KpiRow kpis={[
        { label: 'New This Week', value: '186', tone: COLORS.navy },
        { label: 'Qualified', value: '92', tone: COLORS.amber },
        { label: 'Admitted', value: '28', tone: COLORS.green },
      ]} />
      <RowList cols={['1.5fr', '1fr', '0.9fr', '0.9fr']} firstHighlight rows={[
        [{ title: 'Aarav Sharma', sub: "Parent: R. Sharma · Mumbai" }, 'Class 9 · CBSE', { pill: 'WhatsApp', color: COLORS.wa }, { pillSolid: 'Hot', color: COLORS.red }],
        [{ title: 'Diya Kumar', sub: "Parent: A. Kumar · Delhi" }, 'Grade 11 · Science', { pill: 'Web Form', color: COLORS.navy }, { pillSolid: 'Visit Done', color: COLORS.amber }],
        [{ title: 'Ishaan Verma', sub: "Parent: S. Verma · Pune" }, 'NEET Coaching', { pill: 'Google Ads', color: COLORS.purple }, { pillSolid: 'Hot', color: COLORS.red }],
        [{ title: 'Myra Nair', sub: "Parent: P. Nair · Bengaluru" }, 'Pre-KG · ICSE', { pill: 'Referral', color: COLORS.teal }, { pillSolid: 'Admitted', color: COLORS.green }],
        [{ title: 'Vivaan Agarwal', sub: "Parent: V. Agarwal · Chennai" }, 'JEE Coaching', { pill: 'WhatsApp', color: COLORS.wa }, { pillSolid: 'Warm', color: COLORS.amber }],
      ]} />
    </Frame>
  )
}

function EduCounsellor() {
  return (
    <Frame title="Counsellor Pipeline — This Week" badge="Live">
      <KpiRow kpis={[
        { label: 'Active Leads', value: '186', tone: COLORS.navy },
        { label: 'Counselled', value: '92', tone: COLORS.amber },
        { label: 'Converted', value: '28', tone: COLORS.green },
      ]} />
      <RowList cols={['1.5fr', '1fr', '0.9fr', '0.9fr']} rows={[
        [{ title: 'Priya (Admissions)', sub: '42 leads' }, { strong: '18 counselled' }, { strong: '8 admitted', color: COLORS.green }, { pill: '44%', color: COLORS.green }],
        [{ title: 'Rahul (Senior)', sub: '38 leads' }, { strong: '22 counselled' }, { strong: '12 admitted', color: COLORS.green }, { pill: '55%', color: COLORS.green }],
        [{ title: 'Anita (Coaching)', sub: '56 leads' }, { strong: '24 counselled' }, { strong: '4 admitted', color: COLORS.amber }, { pill: '17%', color: COLORS.amber }],
        [{ title: 'Vikram (Primary)', sub: '28 leads' }, { strong: '16 counselled' }, { strong: '3 admitted', color: COLORS.amber }, { pill: '19%', color: COLORS.amber }],
        [{ title: 'Deepa (Secondary)', sub: '22 leads' }, { strong: '12 counselled' }, { strong: '1 admitted', color: COLORS.red }, { pill: '8%', color: COLORS.red }],
      ]} />
    </Frame>
  )
}

function EduParents() {
  return (
    <Frame title="Parent Communication — Today" badge="Live">
      <KpiRow kpis={[
        { label: 'Messages Sent', value: '248', tone: COLORS.wa },
        { label: 'Document Shared', value: '62', tone: COLORS.navy },
        { label: 'Replies', value: '142', tone: COLORS.green },
      ]} />
      <RowList cols={['1.3fr', '1.8fr', '0.8fr', '0.8fr']} firstHighlight rows={[
        [{ title: 'R. Sharma', sub: 'Aarav · Class 9' }, 'Counselling slot confirmed · Tomorrow 11am', { pill: 'Reminder', color: COLORS.navy }, { pillSolid: 'Read', color: COLORS.green }],
        [{ title: 'A. Kumar', sub: 'Diya · Grade 11' }, 'Document checklist shared', { pill: 'Doc', color: COLORS.purple }, { pillSolid: 'Read', color: COLORS.green }],
        [{ title: 'S. Verma', sub: 'Ishaan · NEET' }, 'Mock test scores attached', { pill: 'Report', color: COLORS.amber }, { pillSolid: 'Read', color: COLORS.green }],
        [{ title: 'P. Nair', sub: 'Myra · Pre-KG' }, 'Admission offer letter attached', { pill: 'Offer', color: COLORS.green }, { pillSolid: 'Replied', color: COLORS.green }],
        [{ title: 'V. Agarwal', sub: 'Vivaan · JEE' }, 'Fee payment reminder', { pill: 'Reminder', color: COLORS.navy }, { pillSolid: 'Delivered', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

function EduFees() {
  return (
    <Frame title="Fee Tracking — Term 2" badge="Live">
      <KpiRow kpis={[
        { label: 'Collected', value: '₹22.4L', tone: COLORS.green },
        { label: 'Pending', value: '₹8.6L', tone: COLORS.amber },
        { label: 'Overdue', value: '₹2.4L', tone: COLORS.red },
      ]} />
      <RowList cols={['1.4fr', '1fr', '0.9fr', '0.9fr']} rows={[
        [{ title: 'Aarav Sharma', sub: 'Class 9 · CBSE' }, { strong: '₹42,000' }, 'Due: Dec 10', { pillSolid: 'Paid', color: COLORS.green }],
        [{ title: 'Diya Kumar', sub: 'Grade 11 · Science' }, { strong: '₹68,000' }, 'Due: Dec 15', { pillSolid: 'Partial', color: COLORS.purple }],
        [{ title: 'Ishaan Verma', sub: 'NEET Coaching' }, { strong: '₹1,20,000' }, 'Due: Dec 5', { pillSolid: 'Overdue', color: COLORS.red }],
        [{ title: 'Myra Nair', sub: 'Pre-KG · ICSE' }, { strong: '₹24,000' }, 'Due: Dec 20', { pillSolid: 'Pending', color: COLORS.amber }],
        [{ title: 'Vivaan Agarwal', sub: 'JEE Coaching' }, { strong: '₹96,000' }, 'Due: Dec 1', { pillSolid: 'Paid', color: COLORS.green }],
      ]} />
    </Frame>
  )
}

/* ============================================================
   REAL ESTATE (4 tabs)
   ============================================================ */
function RealEstateEnquiries() {
  return (
    <Frame title="Property Enquiries — This Week" badge="Live">
      <KpiRow kpis={[
        { label: 'New This Week', value: '142', tone: COLORS.navy },
        { label: 'Hot Leads', value: '48', tone: COLORS.red },
        { label: 'Converted', value: '12', tone: COLORS.green },
      ]} />
      <RowList cols={['1.4fr', '1.2fr', '0.9fr', '0.9fr']} firstHighlight rows={[
        [{ title: 'A. Kumar', sub: 'Budget: ₹1.2Cr · Pune' }, '3BHK · Kharadi', { pill: '99acres', color: COLORS.orange }, { pillSolid: 'Hot', color: COLORS.red }],
        [{ title: 'P. Sharma', sub: 'Budget: ₹85L · Mumbai' }, '2BHK · Andheri W', { pill: 'MagicBricks', color: COLORS.purple }, { pillSolid: 'Qualified', color: COLORS.amber }],
        [{ title: 'R. Verma', sub: 'Budget: ₹2.4Cr · Bengaluru' }, '4BHK · Whitefield', { pill: 'Housing', color: COLORS.navy }, { pillSolid: 'Hot', color: COLORS.red }],
        [{ title: 'S. Nair', sub: 'Budget: ₹65L · Kochi' }, '2BHK · Kakkanad', { pill: 'FB Lead', color: COLORS.navyDeep }, { pillSolid: 'Warm', color: COLORS.amber }],
        [{ title: 'V. Agarwal', sub: 'Budget: ₹1.8Cr · Chennai' }, '3BHK · OMR', { pill: 'WhatsApp', color: COLORS.wa }, { pillSolid: 'Hot', color: COLORS.red }],
      ]} />
    </Frame>
  )
}

function RealEstateVisits() {
  return (
    <Frame title="Site Visits — This Week" badge="Live">
      <KpiRow kpis={[
        { label: 'Scheduled', value: '38', tone: COLORS.navy },
        { label: 'Done', value: '24', tone: COLORS.green },
        { label: 'No-Shows', value: '4', tone: COLORS.red },
      ]} />
      <RowList cols={['0.7fr', '1.4fr', '1.2fr', '0.9fr']} firstHighlight rows={[
        [{ strong: 'Mon', color: COLORS.navy }, { title: 'A. Kumar', sub: 'Rahul (sales)' }, '3BHK · Kharadi', { pillSolid: 'Confirmed', color: COLORS.green }],
        [{ strong: 'Tue', color: COLORS.navy }, { title: 'P. Sharma', sub: 'Priya (sales)' }, '2BHK · Andheri W', { pillSolid: 'Confirmed', color: COLORS.green }],
        [{ strong: 'Wed', color: COLORS.navy }, { title: 'R. Verma', sub: 'Rahul (sales)' }, '4BHK · Whitefield', { pillSolid: 'Confirmed', color: COLORS.green }],
        [{ strong: 'Thu', color: COLORS.navy }, { title: 'S. Nair', sub: 'Anita (sales)' }, '2BHK · Kakkanad', { pillSolid: 'Pending', color: COLORS.amber }],
        [{ strong: 'Fri', color: COLORS.navy }, { title: 'V. Agarwal', sub: 'Priya (sales)' }, '3BHK · OMR', { pillSolid: 'Pending', color: COLORS.amber }],
      ]} />
    </Frame>
  )
}

function RealEstateFollowup() {
  return (
    <Frame title="WhatsApp Follow-Up Queue" badge="Live">
      <KpiRow kpis={[
        { label: 'Due Today', value: '28', tone: COLORS.navy },
        { label: 'This Week', value: '142', tone: COLORS.amber },
        { label: 'Overdue', value: '8', tone: COLORS.red },
      ]} />
      <RowList cols={['1.4fr', '1fr', '1fr', '0.9fr']} firstHighlight rows={[
        [{ title: 'A. Kumar', sub: '3BHK Kharadi · Site visit done' }, 'Day 7 follow-up', { pill: 'Today', color: COLORS.navy }, { pillSolid: 'Due', color: COLORS.navy }],
        [{ title: 'P. Sharma', sub: '2BHK Andheri · Site visit done' }, 'Day 3 follow-up', { pill: 'Today', color: COLORS.navy }, { pillSolid: 'Due', color: COLORS.navy }],
        [{ title: 'R. Verma', sub: '4BHK Whitefield · Negotiating' }, 'Day 14 follow-up', { pill: 'Tomorrow', color: COLORS.amber }, { pillSolid: 'Scheduled', color: COLORS.amber }],
        [{ title: 'S. Nair', sub: '2BHK Kakkanad · Cold' }, 'Day 21 nurture', { pill: '3 days', color: COLORS.muted }, { pillSolid: 'Scheduled', color: COLORS.amber }],
        [{ title: 'V. Agarwal', sub: '3BHK OMR · Hot lead' }, 'Day 1 follow-up', { pill: 'Today', color: COLORS.navy }, { pillSolid: 'Due', color: COLORS.navy }],
      ]} />
    </Frame>
  )
}

function RealEstateBookings() {
  return (
    <Frame title="Bookings — December" badge="Live">
      <KpiRow kpis={[
        { label: 'Booked MTD', value: '12', tone: COLORS.green },
        { label: 'Booking Value', value: '₹18.6Cr', tone: COLORS.navy },
        { label: 'Agreement Signed', value: '8', tone: COLORS.purple },
      ]} />
      <RowList cols={['1.4fr', '1.2fr', '1fr', '0.9fr']} rows={[
        [{ title: 'R. Verma', sub: 'Whitefield Heights · 4BHK' }, { strong: '₹2.4Cr' }, 'Nov 28', { pillSolid: 'Possession Due', color: COLORS.green }],
        [{ title: 'A. Kumar', sub: 'Kharadi Residences · 3BHK' }, { strong: '₹1.2Cr' }, 'Dec 02', { pillSolid: 'Agreement Done', color: COLORS.purple }],
        [{ title: 'P. Sharma', sub: 'Andheri Towers · 2BHK' }, { strong: '₹85L' }, 'Dec 08', { pillSolid: 'Loan Approved', color: COLORS.amber }],
        [{ title: 'V. Agarwal', sub: 'OMR Skyline · 3BHK' }, { strong: '₹1.8Cr' }, 'Dec 12', { pillSolid: 'Booking Done', color: COLORS.navy }],
        [{ title: 'S. Nair', sub: 'Kakkanad Greens · 2BHK' }, { strong: '₹65L' }, 'Dec 18', { pillSolid: 'Token Paid', color: COLORS.navy }],
      ]} />
    </Frame>
  )
}

export const INDUSTRY_CRM_TAB_MOCKUPS = {
  // Sales Teams
  salesLeadCapture: SalesLeadCapture,
  salesPipelineKanban: SalesPipeline,
  salesForecastList: SalesForecast,
  salesWhatsAppInbox: SalesWhatsApp,
  // Service Businesses
  serviceBookings: ServiceBookings,
  serviceJobs: ServiceJobs,
  serviceBilling: ServiceBilling,
  serviceRetention: ServiceRetention,
  // Retail & Distribution
  retailDealers: RetailDealers,
  retailOrders: RetailOrders,
  retailDelivery: RetailDelivery,
  retailCollections: RetailCollections,
  // Healthcare
  healthEnquiries: HealthEnquiries,
  healthAppointments: HealthAppointments,
  healthCommunication: HealthCommunication,
  healthBilling: HealthBilling,
  // Education
  eduEnquiries: EduEnquiries,
  eduCounsellor: EduCounsellor,
  eduParents: EduParents,
  eduFees: EduFees,
  // Real Estate
  realEstateEnquiries: RealEstateEnquiries,
  realEstateVisits: RealEstateVisits,
  realEstateFollowup: RealEstateFollowup,
  realEstateBookings: RealEstateBookings,
}
