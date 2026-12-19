// SVG-style hero dashboards for the 6 non-manufacturing CRM-by-Industry
// landing pages (sales teams, service businesses, retail/distribution,
// healthcare, education, real estate). Pattern mirrors ManufacturingMockups
// — same Frame component, same KPI + chart + list layout — but each dashboard
// reflects the specific industry's workflow.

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

function Chart({ title, bars, highlightLast = 3 }) {
  // Normalize so the tallest bar hits 95% of the chart body — keeps a small
  // breathing gap at the top and prevents overflow when values exceed 100.
  const peak = Math.max(...bars, 1)
  return (
    <div style={{
      border: `1px solid ${COLORS.line}`,
      borderRadius: 12,
      padding: 12,
      background: '#fff',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>{title}</div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 4, minHeight: 0 }}>
        {bars.map((h, i) => (
          <div key={i} className={anim.bar} style={{
            flex: 1,
            height: `${(h / peak) * 95}%`,
            background: i === bars.length - 1 ? COLORS.navy : i >= bars.length - highlightLast ? COLORS.navyDeep : COLORS.line,
            borderRadius: 4,
            opacity: i === bars.length - 1 ? 1 : 0.85,
            animationDelay: `${i * 45}ms`,
          }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: COLORS.muted, marginTop: 6 }}>
        <span>Jan</span><span>Dec</span>
      </div>
    </div>
  )
}

function PipelineList({ title, stages, max }) {
  const topVal = max || Math.max(...stages.map(s => s.value))
  return (
    <div style={{
      border: `1px solid ${COLORS.line}`,
      borderRadius: 12,
      padding: 12,
      background: '#fff',
    }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {stages.map((s, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 3 }}>
              <span style={{ color: COLORS.muted }}>{s.label}</span>
              <span style={{ color: COLORS.ink, fontWeight: 700 }}>{s.value}</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: COLORS.line, overflow: 'hidden' }}>
              <div className={anim.pipelineBar} style={{ width: `${(s.value / topVal) * 100}%`, height: '100%', background: s.color, borderRadius: 3, animationDelay: `${300 + i * 120}ms` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================
   1. Sales Teams Dashboard
   ============================================================ */
function SalesTeamsDashboard() {
  return (
    <Frame title="Sales CRM · Team Dashboard" badge="LIVE">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Kpi label="Hot Leads" value="38" tone={COLORS.navy} />
        <Kpi label="Open Deals" value="124" tone={COLORS.amber} />
        <Kpi label="Pipeline Value" value="₹2.4Cr" tone={COLORS.green} />
        <Kpi label="Won MTD" value="₹48.2L" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 12, flex: 1 }}>
        <Chart title="Monthly Revenue Trend" bars={[48, 62, 55, 71, 68, 83, 76, 88, 82, 94, 102, 118]} />
        <PipelineList title="Deal Pipeline" stages={[
          { label: 'Qualified', value: 42, color: COLORS.navy },
          { label: 'Demo Done', value: 28, color: COLORS.amber },
          { label: 'Negotiating', value: 15, color: COLORS.purple },
          { label: 'Verbal Yes', value: 8, color: COLORS.green },
        ]} />
      </div>
    </Frame>
  )
}

/* ============================================================
   2. Service Businesses Dashboard
   ============================================================ */
function ServiceBusinessesDashboard() {
  return (
    <Frame title="Service CRM · Business Dashboard" badge="LIVE">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Kpi label="Today's Bookings" value="28" tone={COLORS.navy} />
        <Kpi label="Active Jobs" value="14" tone={COLORS.amber} />
        <Kpi label="Revenue MTD" value="₹8.4L" tone={COLORS.green} />
        <Kpi label="Repeat Rate" value="62%" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 12, flex: 1 }}>
        <Chart title="Monthly Bookings Trend" bars={[58, 72, 65, 81, 78, 93, 86, 98, 92, 104, 112, 125]} />
        <PipelineList title="Job Status" stages={[
          { label: 'Scheduled', value: 18, color: COLORS.navy },
          { label: 'In Progress', value: 14, color: COLORS.amber },
          { label: 'Ready for Billing', value: 6, color: COLORS.purple },
          { label: 'Paid', value: 24, color: COLORS.green },
        ]} />
      </div>
    </Frame>
  )
}

/* ============================================================
   3. Retail & Distribution Dashboard
   ============================================================ */
function RetailDistributionDashboard() {
  return (
    <Frame title="Distribution CRM · Dealer Dashboard" badge="LIVE">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Kpi label="Active Dealers" value="142" tone={COLORS.navy} />
        <Kpi label="Pending Orders" value="38" tone={COLORS.amber} />
        <Kpi label="Dispatched MTD" value="₹92L" tone={COLORS.green} />
        <Kpi label="Outstanding" value="₹28.6L" tone={COLORS.red} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 12, flex: 1 }}>
        <Chart title="Monthly Order Volume" bars={[72, 68, 85, 78, 92, 86, 102, 94, 108, 115, 122, 138]} />
        <PipelineList title="Collections Aging" stages={[
          { label: '0-30 days', value: 48, color: COLORS.green },
          { label: '31-60 days', value: 22, color: COLORS.amber },
          { label: '61-90 days', value: 12, color: COLORS.purple },
          { label: '90+ days overdue', value: 6, color: COLORS.red },
        ]} />
      </div>
    </Frame>
  )
}

/* ============================================================
   4. Healthcare Dashboard
   ============================================================ */
function HealthcareDashboard() {
  return (
    <Frame title="Healthcare CRM · Clinic Dashboard" badge="LIVE">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Kpi label="Today's Appointments" value="32" tone={COLORS.navy} />
        <Kpi label="Patients MTD" value="486" tone={COLORS.teal} />
        <Kpi label="Follow-ups Due" value="47" tone={COLORS.amber} />
        <Kpi label="Revenue MTD" value="₹14.2L" tone={COLORS.green} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 12, flex: 1 }}>
        <Chart title="Monthly Patient Visits" bars={[62, 58, 72, 68, 82, 78, 92, 85, 98, 102, 108, 122]} />
        <PipelineList title="Appointment Status" stages={[
          { label: 'Scheduled', value: 32, color: COLORS.navy },
          { label: 'In Consultation', value: 8, color: COLORS.amber },
          { label: 'Consultation Done', value: 18, color: COLORS.teal },
          { label: 'Follow-up Booked', value: 14, color: COLORS.green },
        ]} />
      </div>
    </Frame>
  )
}

/* ============================================================
   5. Education Dashboard
   ============================================================ */
function EducationDashboard() {
  return (
    <Frame title="Education CRM · Admission Dashboard" badge="LIVE">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Kpi label="Enquiries · Week" value="186" tone={COLORS.navy} />
        <Kpi label="Counselling Done" value="42" tone={COLORS.amber} />
        <Kpi label="Admissions MTD" value="28" tone={COLORS.green} />
        <Kpi label="Fees Collected" value="₹22.4L" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 12, flex: 1 }}>
        <Chart title="Monthly Admission Trend" bars={[42, 48, 38, 56, 62, 58, 72, 68, 84, 92, 105, 128]} />
        <PipelineList title="Admission Funnel" stages={[
          { label: 'Enquiry', value: 186, color: COLORS.navy },
          { label: 'Counselling', value: 92, color: COLORS.amber },
          { label: 'Campus Visit', value: 48, color: COLORS.purple },
          { label: 'Fee Paid', value: 28, color: COLORS.green },
        ]} max={186} />
      </div>
    </Frame>
  )
}

/* ============================================================
   6. Real Estate Dashboard
   ============================================================ */
function RealEstateDashboard() {
  return (
    <Frame title="Real Estate CRM · Sales Dashboard" badge="LIVE">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Kpi label="Hot Leads" value="64" tone={COLORS.navy} />
        <Kpi label="Site Visits · Week" value="38" tone={COLORS.amber} />
        <Kpi label="Bookings MTD" value="12" tone={COLORS.green} />
        <Kpi label="Booking Value" value="₹18.6Cr" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 12, flex: 1 }}>
        <Chart title="Monthly Bookings Trend" bars={[32, 28, 42, 38, 52, 48, 62, 58, 72, 82, 95, 108]} />
        <PipelineList title="Deal Pipeline" stages={[
          { label: 'Enquiry', value: 142, color: COLORS.navy },
          { label: 'Site Visit', value: 64, color: COLORS.amber },
          { label: 'Negotiating', value: 28, color: COLORS.purple },
          { label: 'Booked', value: 12, color: COLORS.green },
        ]} max={142} />
      </div>
    </Frame>
  )
}

export const INDUSTRY_CRM_MOCKUPS = {
  salesTeamsDashboard: SalesTeamsDashboard,
  serviceBusinessesDashboard: ServiceBusinessesDashboard,
  retailDistributionDashboard: RetailDistributionDashboard,
  healthcareDashboard: HealthcareDashboard,
  educationDashboard: EducationDashboard,
  realEstateDashboard: RealEstateDashboard,
}
