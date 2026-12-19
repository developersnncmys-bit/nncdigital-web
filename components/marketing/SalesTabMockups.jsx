// Additional SVG mockups for Sales CRM keyword pages. Covers the varied tab
// themes beyond the 4 core SalesMockups (lead inbox, pipeline, forecast,
// WhatsApp chat). Same visual language — soft pills, pulsing LIVE badge,
// animated chart bars, count-up KPIs.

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
      {delta && <div style={{ fontSize: 10, color: COLORS.green, fontWeight: 600, marginTop: 2 }}>{delta}</div>}
    </div>
  )
}

/* ============================================================
   1. GST Invoicing — invoice preview with CGST/SGST split
   ============================================================ */
export function GstInvoicingMockup() {
  return (
    <Frame title="NNC Sales CRM · GST Invoice" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Invoiced MTD" value="₹48.2L" tone={COLORS.navy} />
        <Kpi label="Collected" value="₹31.4L" tone={COLORS.green} />
        <Kpi label="GSTR-1 Ready" value="142" tone={COLORS.navyDeep} />
      </div>
      <div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 12, padding: 16, background: '#fff', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.3 }}>Tax Invoice</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.ink, marginTop: 2 }}>INV/26-27/482</div>
            <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 2 }}>GSTIN · 29AABCU9603R1ZX</div>
          </div>
          <SoftPill color={COLORS.green} label="Paid" />
        </div>
        <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
          <div style={{ flex: 1, background: COLORS.paper, padding: '8px 10px', borderRadius: 8, border: `1px solid ${COLORS.line}` }}>
            <div style={{ fontSize: 9, color: COLORS.muted, fontWeight: 600, textTransform: 'uppercase' }}>Bill To</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.ink, marginTop: 2 }}>ABC Logistics Pvt Ltd</div>
            <div style={{ fontSize: 10, color: COLORS.muted }}>Mumbai, Maharashtra · 29ABCDE1234F1Z5</div>
          </div>
          <div style={{ flex: 1, background: COLORS.paper, padding: '8px 10px', borderRadius: 8, border: `1px solid ${COLORS.line}` }}>
            <div style={{ fontSize: 9, color: COLORS.muted, fontWeight: 600, textTransform: 'uppercase' }}>Place of Supply</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.ink, marginTop: 2 }}>Maharashtra (27)</div>
            <div style={{ fontSize: 10, color: COLORS.muted }}>Inter-state · IGST applicable</div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${COLORS.line}`, paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
          {[
            { d: 'Sales CRM Pro · Annual · 10 users', hsn: '998313', amt: '71,880' },
            { d: 'WhatsApp Business Add-on · 10 users', hsn: '998313', amt: '12,000' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 0.7fr 0.6fr', gap: 10, fontSize: 11, alignItems: 'center' }}>
              <span style={{ color: COLORS.ink }}>{r.d}</span>
              <span style={{ color: COLORS.muted, fontSize: 10 }}>HSN {r.hsn}</span>
              <span style={{ color: COLORS.ink, fontWeight: 600, textAlign: 'right' }}>₹{r.amt}</span>
            </div>
          ))}
          <div style={{ marginTop: 'auto', borderTop: `1px solid ${COLORS.line}`, paddingTop: 10, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {[
              { l: 'Subtotal', v: '₹83,880' },
              { l: 'CGST 9%', v: '₹7,549' },
              { l: 'SGST 9%', v: '₹7,549' },
              { l: 'Total', v: '₹98,978', strong: true },
            ].map((t, i) => (
              <div key={i}>
                <div style={{ fontSize: 9, color: COLORS.muted, fontWeight: 600, textTransform: 'uppercase' }}>{t.l}</div>
                <div style={{ fontSize: t.strong ? 13 : 11, fontWeight: t.strong ? 800 : 600, color: t.strong ? COLORS.navy : COLORS.ink, marginTop: 1 }}>{t.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  )
}

/* ============================================================
   2. Indian Payments — UPI/Razorpay collection dashboard
   ============================================================ */
export function IndianPaymentsMockup() {
  const bars = [52, 68, 48, 82, 74, 94, 88, 108]
  const peak = Math.max(...bars)
  return (
    <Frame title="NNC Sales CRM · Collections" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Collected · MTD" value="₹31.4L" tone={COLORS.green} />
        <Kpi label="UPI %" value="68%" tone={COLORS.navy} />
        <Kpi label="Pending Links" value="24" tone={COLORS.amber} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 12, flex: 1, minHeight: 0 }}>
        <div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 12, padding: 12, background: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>Weekly Collections</div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 6, minHeight: 0 }}>
            {bars.map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div className={anim.bar} style={{
                  width: '100%', height: `${(h / peak) * 92}%`,
                  background: i === bars.length - 1 ? COLORS.green : i >= bars.length - 3 ? `${COLORS.green}aa` : COLORS.line,
                  borderRadius: 4, animationDelay: `${i * 60}ms`,
                }} />
                <span style={{ fontSize: 9, color: COLORS.muted }}>W{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 12, padding: 12, background: '#fff' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>Payment Methods</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { l: 'UPI', v: '₹21.4L', pct: 68, c: COLORS.navy },
              { l: 'Cards', v: '₹6.8L', pct: 22, c: COLORS.purple },
              { l: 'Net Banking', v: '₹2.4L', pct: 8, c: COLORS.teal },
              { l: 'Bank Transfer', v: '₹0.8L', pct: 2, c: COLORS.amber },
            ].map((m, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 3 }}>
                  <span style={{ color: COLORS.ink, fontWeight: 600 }}>{m.l}</span>
                  <span style={{ color: COLORS.muted }}>{m.v} · {m.pct}%</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: COLORS.line, overflow: 'hidden' }}>
                  <div className={anim.pipelineBar} style={{ width: `${m.pct}%`, height: '100%', background: m.c, borderRadius: 3, animationDelay: `${300 + i * 120}ms` }} />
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
   3. Template Library — pre-approved regional templates
   ============================================================ */
export function TemplateLibraryMockup() {
  return (
    <Frame title="NNC Sales CRM · Template Library" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Templates" value="48" tone={COLORS.navy} />
        <Kpi label="Languages" value="9" tone={COLORS.purple} />
        <Kpi label="Sent · MTD" value="12,842" tone={COLORS.green} />
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {[
          { l: 'All', active: true },
          { l: 'English' },
          { l: 'हिंदी' },
          { l: 'मराठी' },
          { l: 'தமிழ்' },
          { l: 'తెలుగు' },
        ].map((f, i) => (
          <span key={i} style={{
            fontSize: 10, fontWeight: 600, padding: '4px 10px', borderRadius: 6,
            color: f.active ? '#fff' : COLORS.ink,
            background: f.active ? COLORS.navy : '#fff',
            border: f.active ? 'none' : `1px solid ${COLORS.line}`,
          }}>{f.l}</span>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {[
          { name: 'Welcome Enquiry · English', cat: 'Enquiry · Utility', sent: '4,218', color: COLORS.navy },
          { name: 'नया पूछताछ स्वागत · Hindi', cat: 'Enquiry · Utility', sent: '2,942', color: COLORS.purple },
          { name: 'Quote Follow-up Day 3 · Tamil', cat: 'Marketing · Follow-up', sent: '1,086', color: COLORS.amber },
          { name: 'GST Invoice Shared · Multi-lang', cat: 'Transaction · Utility', sent: '3,284', color: COLORS.green },
          { name: 'Payment Reminder · 7 days · Hindi', cat: 'Marketing · Reminder', sent: '1,312', color: COLORS.red },
        ].map((t, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '1.6fr 1fr 0.7fr 0.8fr',
            alignItems: 'center', gap: 10,
            padding: '10px 12px', background: i === 0 ? '#eff6ff' : '#fff',
            border: `1px solid ${i === 0 ? '#bfdbfe' : COLORS.line}`, borderRadius: 10, fontSize: 11.5,
          }}>
            <span style={{ fontWeight: 600, color: COLORS.ink }}>{t.name}</span>
            <span style={{ color: COLORS.muted, fontSize: 10 }}>{t.cat}</span>
            <span style={{ color: COLORS.ink, fontWeight: 700, fontSize: 11 }}>{t.sent}</span>
            <SoftPill color={COLORS.green} label="Approved" dense />
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   4. Onboarding Setup — 1-day setup wizard
   ============================================================ */
export function OnboardingSetupMockup() {
  const steps = [
    { title: 'Account created', sub: 'Team · 8 users invited', status: 'done', time: '8 min' },
    { title: 'Pipeline configured', sub: 'Qualified → Quoted → Won stages', status: 'done', time: '12 min' },
    { title: 'Leads imported', sub: '842 records from Zoho CRM', status: 'done', time: '18 min' },
    { title: 'WhatsApp Business connected', sub: '+91 98765 **210 verified', status: 'done', time: '22 min' },
    { title: 'GST invoice template', sub: 'HSN 998313 · auto split by state', status: 'active', time: '28 min' },
    { title: 'Team training session', sub: 'Live 1-hour walk-through', status: 'pending', time: 'Scheduled' },
  ]
  return (
    <Frame title="NNC Sales CRM · Setup Progress" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Steps Done" value="4" tone={COLORS.green} delta="of 6 · 67%" />
        <Kpi label="Time Elapsed" value="28m" tone={COLORS.navy} />
        <Kpi label="Go Live · ETA" value="Today" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        {steps.map((s, i) => {
          const c = s.status === 'done' ? COLORS.green : s.status === 'active' ? COLORS.navy : COLORS.muted
          return (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '28px 1fr auto',
              alignItems: 'center', gap: 12,
              padding: '10px 12px',
              background: s.status === 'active' ? '#eff6ff' : '#fff',
              border: `1px solid ${s.status === 'active' ? '#bfdbfe' : COLORS.line}`,
              borderRadius: 10,
            }}>
              <span style={{
                width: 24, height: 24, borderRadius: '50%',
                background: `${c}1a`, color: c,
                border: `1.5px solid ${c}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800,
              }}>{s.status === 'done' ? '✓' : i + 1}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.ink }}>{s.title}</div>
                <div style={{ fontSize: 10, color: COLORS.muted }}>{s.sub}</div>
              </div>
              <span style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600 }}>{s.time}</span>
            </div>
          )
        })}
      </div>
    </Frame>
  )
}

/* ============================================================
   5. Pricing Plans — transparent pricing table
   ============================================================ */
export function PricingPlansMockup() {
  const plans = [
    { name: 'Starter', price: 'Rs. 2,999', per: '/mo', users: 'Up to 5 users', features: ['Lead inbox', 'Pipeline', 'WhatsApp Business', 'GST invoicing'], color: COLORS.navy },
    { name: 'Pro', price: 'Rs. 5,999', per: '/mo', users: 'Up to 10 users', features: ['Everything in Starter', 'Forecasting', 'Automation rules', 'Priority support'], color: COLORS.navyDeep, highlight: true },
    { name: 'Growth', price: 'Rs. 12,999', per: '/mo', users: 'Up to 25 users', features: ['Everything in Pro', 'Multi-branch', 'API access', 'Dedicated success manager'], color: COLORS.purple },
  ]
  return (
    <Frame title="NNC Sales CRM · Pricing" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Annual Billing · Save" value="20%" tone={COLORS.green} />
        <Kpi label="No Contract" value="Monthly" tone={COLORS.navy} />
        <Kpi label="Free Trial" value="30 days" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, flex: 1, minHeight: 0 }}>
        {plans.map((p, i) => (
          <div key={i} style={{
            background: p.highlight ? `${p.color}08` : '#fff',
            borderRadius: 12,
            padding: 14,
            border: p.highlight ? `1.5px solid ${p.color}66` : `1px solid ${COLORS.line}`,
            display: 'flex', flexDirection: 'column',
            position: 'relative',
          }}>
            {p.highlight && (
              <span style={{ position: 'absolute', top: -8, left: 14 }}>
                <SoftPill color={p.color} label="Most popular" dense />
              </span>
            )}
            <div style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.3 }}>{p.name}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 6 }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: p.color }}>
                <AnimatedNumber>{p.price}</AnimatedNumber>
              </span>
              <span style={{ fontSize: 11, color: COLORS.muted }}>{p.per}</span>
            </div>
            <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 2 }}>{p.users}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12, flex: 1 }}>
              {p.features.map((f, j) => (
                <div key={j} style={{ display: 'flex', gap: 7, alignItems: 'start', fontSize: 10.5 }}>
                  <span style={{ color: p.color, fontWeight: 700, fontSize: 11 }}>✓</span>
                  <span style={{ color: COLORS.ink }}>{f}</span>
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
   6. Team Dashboard — rep scorecards / team performance
   ============================================================ */
export function TeamDashboardMockup() {
  const reps = [
    { name: 'Sneha P.', deals: 18, value: '₹14.2L', quota: 92, color: COLORS.green, trend: '▲ 12%' },
    { name: 'Rahul M.', deals: 16, value: '₹12.6L', quota: 84, color: COLORS.navy, trend: '▲ 8%' },
    { name: 'Priya K.', deals: 12, value: '₹9.8L', quota: 68, color: COLORS.amber, trend: '▲ 4%' },
    { name: 'Imran K.', deals: 10, value: '₹8.4L', quota: 58, color: COLORS.amber, trend: '— 0%' },
    { name: 'Vikram S.', deals: 7, value: '₹5.2L', quota: 38, color: COLORS.red, trend: '▼ 6%' },
  ]
  return (
    <Frame title="NNC Sales CRM · Team Scorecards" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Team Quota" value="₹60L" tone={COLORS.navy} />
        <Kpi label="Achieved · MTD" value="₹50.2L" tone={COLORS.green} delta="83% of target" />
        <Kpi label="Avg Deals / Rep" value="12.6" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {reps.map((r, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '1.2fr 0.5fr 0.7fr 1.5fr 0.5fr',
            alignItems: 'center', gap: 12,
            padding: '11px 12px',
            background: i === 0 ? '#eff6ff' : '#fff',
            border: `1px solid ${i === 0 ? '#bfdbfe' : COLORS.line}`, borderRadius: 10, fontSize: 12,
          }}>
            <span style={{ fontWeight: 600, color: COLORS.ink }}>{r.name}</span>
            <span style={{ color: COLORS.muted, fontSize: 11 }}>{r.deals} deals</span>
            <span style={{ fontWeight: 700, color: COLORS.ink, fontSize: 11 }}>{r.value}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1, height: 6, borderRadius: 3, background: COLORS.line, overflow: 'hidden' }}>
                <div className={anim.pipelineBar} style={{ width: `${r.quota}%`, height: '100%', background: r.color, borderRadius: 3, animationDelay: `${300 + i * 120}ms` }} />
              </div>
              <span style={{ fontSize: 10, color: r.color, fontWeight: 700, minWidth: 28, textAlign: 'right' }}>{r.quota}%</span>
            </div>
            <span style={{ fontSize: 10, color: r.trend.startsWith('▲') ? COLORS.green : r.trend.startsWith('▼') ? COLORS.red : COLORS.muted, fontWeight: 700, textAlign: 'right' }}>{r.trend}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   7. Automation Rules — triggers and actions
   ============================================================ */
export function AutomationRulesMockup() {
  const rules = [
    { trigger: 'New lead from WhatsApp', action: 'Assign to West zone rep', fires: '4,218', state: 'Active', color: COLORS.navy },
    { trigger: 'Deal value > ₹5L', action: 'Notify sales manager', fires: '142', state: 'Active', color: COLORS.navy },
    { trigger: 'No activity · 3 days', action: 'Send follow-up WhatsApp', fires: '862', state: 'Active', color: COLORS.navy },
    { trigger: 'Deal moved to Quoted', action: 'Share GST invoice template', fires: '324', state: 'Active', color: COLORS.navy },
    { trigger: 'Deal age > 60 days', action: 'Flag stuck · notify owner', fires: '48', state: 'Paused', color: COLORS.amber },
  ]
  return (
    <Frame title="NNC Sales CRM · Automation Rules" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Active Rules" value="24" tone={COLORS.navy} />
        <Kpi label="Fires · MTD" value="5,594" tone={COLORS.green} />
        <Kpi label="Time Saved" value="124h" tone={COLORS.navyDeep} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {rules.map((r, i) => (
          <div key={i} style={{
            padding: '11px 12px',
            background: i === 0 ? '#eff6ff' : '#fff',
            border: `1px solid ${i === 0 ? '#bfdbfe' : COLORS.line}`, borderRadius: 10,
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8, alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 11.5 }}>
                <span style={{ color: COLORS.muted, fontWeight: 500 }}>When</span>
                <SoftPill color={COLORS.amber} label={r.trigger} dense />
                <span style={{ color: COLORS.muted, fontWeight: 500 }}>then</span>
                <SoftPill color={r.color} label={r.action} dense />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 11, color: COLORS.ink, fontWeight: 700 }}>{r.fires}</span>
                <SoftPill color={r.state === 'Active' ? COLORS.green : COLORS.amber} label={r.state} dense />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   8. Activity Feed — deal timeline + rep activity log
   ============================================================ */
export function ActivityFeedMockup() {
  const items = [
    { t: '11:42', icon: '✓', c: COLORS.green, title: 'Deal moved to Negotiating', sub: 'ABC Logistics · ₹5.2L · Sneha P.' },
    { t: '11:28', icon: '●', c: COLORS.wa, title: 'WhatsApp reply from customer', sub: 'Approved the revised quote for Q4' },
    { t: '10:52', icon: '✉', c: COLORS.navy, title: 'Quote shared on WhatsApp', sub: 'Quote-ABC.pdf · ₹5.2L · 3 branches' },
    { t: '10:18', icon: '☎', c: COLORS.amber, title: 'Call logged · 24 min', sub: 'Discussion on bundled pricing and GST invoice per branch' },
    { t: '09:42', icon: '●', c: COLORS.purple, title: 'Deal created', sub: 'ABC Logistics · Negotiating stage · assigned to Sneha P.' },
    { t: 'Dec 01', icon: '●', c: COLORS.navy, title: 'Lead qualified', sub: 'Source: WhatsApp · Score: 82/100 · Hot lead' },
  ]
  return (
    <Frame title="NNC Sales CRM · Deal Activity" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Activities · Today" value="42" tone={COLORS.navy} />
        <Kpi label="Calls Logged" value="18" tone={COLORS.amber} />
        <Kpi label="Deal Age" value="12d" tone={COLORS.navyDeep} />
      </div>
      <div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 12, padding: '14px 16px', background: '#fff', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.ink }}>ABC Logistics · ₹5.2L</div>
          <SoftPill color={COLORS.purple} label="Negotiating" dense />
        </div>
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 11, top: 6, bottom: 6, width: 1, background: COLORS.line }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {items.map((it, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '22px 1fr auto', alignItems: 'start', gap: 10, position: 'relative' }}>
                <span style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: `${it.c}1a`, color: it.c,
                  border: `1.5px solid ${it.c}`,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 800,
                  zIndex: 1,
                }}>{it.icon}</span>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: COLORS.ink }}>{it.title}</div>
                  <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 1 }}>{it.sub}</div>
                </div>
                <span style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600 }}>{it.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  )
}

/* ============================================================
   9. Lead Scoring — Hot/Warm/Cold qualification view
   ============================================================ */
export function LeadScoringMockup() {
  const leads = [
    { name: 'Rohit Sharma', co: 'Rohit Industries', score: 92, band: 'Hot', bandC: COLORS.red, factors: 'WhatsApp · 3 replies · Visited pricing' },
    { name: 'Priya Patel', co: 'Nextgen Cars', score: 78, band: 'Hot', bandC: COLORS.red, factors: 'Demo booked · Mid-market · Replied in 2m' },
    { name: 'Imran Khan', co: 'ABC Logistics', score: 64, band: 'Warm', bandC: COLORS.amber, factors: 'Phone call · Budget confirmed · 12m response' },
    { name: 'Sneha Patil', co: 'Trenz Retail', score: 52, band: 'Warm', bandC: COLORS.amber, factors: 'WhatsApp · 1 reply · Opened quote PDF' },
    { name: 'Vikram Singh', co: 'Luma Textiles', score: 28, band: 'Cold', bandC: COLORS.muted, factors: 'Ads · No reply in 48h · Below budget threshold' },
  ]
  return (
    <Frame title="NNC Sales CRM · Lead Scoring" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Hot Leads" value="38" tone={COLORS.red} />
        <Kpi label="Warm Leads" value="92" tone={COLORS.amber} />
        <Kpi label="Cold / Nurture" value="54" tone={COLORS.muted} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {leads.map((l, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '1.3fr 2fr 70px 60px',
            alignItems: 'center', gap: 12,
            padding: '11px 12px',
            background: i === 0 ? '#eff6ff' : '#fff',
            border: `1px solid ${i === 0 ? '#bfdbfe' : COLORS.line}`, borderRadius: 10, fontSize: 12,
          }}>
            <div>
              <div style={{ fontWeight: 600, color: COLORS.ink }}>{l.name}</div>
              <div style={{ fontSize: 10, color: COLORS.muted }}>{l.co}</div>
            </div>
            <div style={{ fontSize: 10.5, color: COLORS.muted }}>{l.factors}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ flex: 1, height: 6, borderRadius: 3, background: COLORS.line, overflow: 'hidden' }}>
                <div className={anim.pipelineBar} style={{ width: `${l.score}%`, height: '100%', background: l.bandC, borderRadius: 3, animationDelay: `${300 + i * 120}ms` }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, color: l.bandC, minWidth: 22, textAlign: 'right' }}>{l.score}</span>
            </div>
            <SoftPill color={l.bandC} label={l.band} dense />
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ============================================================
   10. Nurture Cadence — day-based follow-up sequence
   ============================================================ */
export function NurtureCadenceMockup() {
  const steps = [
    { day: 'Day 0', label: 'Lead captured', channel: 'Auto-reply', ch: COLORS.navy, status: 'done', send: '4,218 sent' },
    { day: 'Day 1', label: 'Welcome + value pitch', channel: 'WhatsApp', ch: COLORS.wa, status: 'done', send: '4,218 sent' },
    { day: 'Day 3', label: 'Case study · industry match', channel: 'WhatsApp', ch: COLORS.wa, status: 'active', send: '2,942 sent' },
    { day: 'Day 7', label: 'Quote · reminder', channel: 'WhatsApp + Email', ch: COLORS.navy, status: 'pending', send: 'Queued 862' },
    { day: 'Day 14', label: 'Demo booking nudge', channel: 'WhatsApp', ch: COLORS.wa, status: 'pending', send: 'Queued 412' },
    { day: 'Day 30', label: 'Long-term nurture handoff', channel: 'Email', ch: COLORS.purple, status: 'pending', send: 'Queued 184' },
  ]
  return (
    <Frame title="NNC Sales CRM · Nurture Cadence" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="In Cadence" value="862" tone={COLORS.navy} />
        <Kpi label="Replied · 14d" value="38%" tone={COLORS.green} />
        <Kpi label="Re-engaged" value="124" tone={COLORS.purple} />
      </div>
      <div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 12, padding: '14px 16px', background: '#fff', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>Follow-Up Cadence · Enquiry → Deal</div>
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 32, top: 8, bottom: 8, width: 1, background: COLORS.line }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {steps.map((s, i) => {
              const dotC = s.status === 'done' ? COLORS.green : s.status === 'active' ? COLORS.navy : COLORS.muted
              return (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '64px 22px 1fr auto', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 10, color: COLORS.muted, fontWeight: 700, textAlign: 'right' }}>{s.day}</span>
                  <span style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: `${dotC}1a`, color: dotC, border: `1.5px solid ${dotC}`,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, fontWeight: 800, zIndex: 1,
                  }}>{s.status === 'done' ? '✓' : i + 1}</span>
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 600, color: COLORS.ink }}>{s.label}</div>
                    <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 1 }}>
                      <span style={{ color: s.ch, fontWeight: 600 }}>{s.channel}</span> · {s.send}
                    </div>
                  </div>
                  <SoftPill color={dotC} label={s.status === 'done' ? 'Sent' : s.status === 'active' ? 'Sending' : 'Scheduled'} dense />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Frame>
  )
}

/* ============================================================
   11. Forecast Scenarios — best/committed/worst case comparison
   ============================================================ */
export function ForecastScenariosMockup() {
  const bars = [
    { label: 'Best case', value: 92, amount: '₹2.12Cr', color: COLORS.navyDeep },
    { label: 'Committed', value: 68, amount: '₹1.43Cr', color: COLORS.navy },
    { label: 'Worst case', value: 48, amount: '₹92L', color: COLORS.amber },
    { label: 'Quota', value: 82, amount: '₹1.74Cr', color: COLORS.red, dashed: true },
  ]
  const stages = [
    { label: 'Verbal Yes (80%)', value: 18, w: 14.4, color: COLORS.green },
    { label: 'Negotiating (50%)', value: 36, w: 18, color: COLORS.purple },
    { label: 'Demo Done (30%)', value: 58, w: 17.4, color: COLORS.amber },
    { label: 'Qualified (10%)', value: 42, w: 4.2, color: COLORS.navy },
  ]
  return (
    <Frame title="NNC Sales CRM · Forecast Scenarios" badge="Live">
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <Kpi label="Committed" value="₹1.43Cr" tone={COLORS.navy} delta="82% of quota" />
        <Kpi label="Best Case" value="₹2.12Cr" tone={COLORS.green} delta="+₹69L upside" />
        <Kpi label="Worst Case" value="₹92L" tone={COLORS.amber} delta="53% of quota" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flex: 1, minHeight: 0 }}>
        <div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 12, padding: 12, background: '#fff' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>Scenario Comparison</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {bars.map((b, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 3 }}>
                  <span style={{ color: COLORS.ink, fontWeight: 600 }}>{b.label}</span>
                  <span style={{ color: b.color, fontWeight: 700 }}>{b.amount}</span>
                </div>
                <div style={{ height: 8, borderRadius: 3, background: COLORS.line, overflow: 'hidden', position: 'relative' }}>
                  <div className={anim.pipelineBar} style={{
                    width: `${b.value}%`, height: '100%',
                    background: b.dashed ? 'transparent' : b.color,
                    border: b.dashed ? `1.5px dashed ${b.color}` : 'none',
                    borderRadius: 3,
                    animationDelay: `${300 + i * 120}ms`,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 12, padding: 12, background: '#fff' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>Weighted by Stage</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {stages.map((s, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.5fr 0.6fr', fontSize: 10.5, alignItems: 'center', gap: 6 }}>
                <span style={{ color: COLORS.ink }}>{s.label}</span>
                <span style={{ color: COLORS.muted, fontWeight: 600 }}>₹{s.value}L</span>
                <span style={{ color: s.color, fontWeight: 700, textAlign: 'right' }}>₹{s.w}L</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: `1px solid ${COLORS.line}`, display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
            <span style={{ color: COLORS.muted, fontWeight: 600 }}>Committed total</span>
            <span style={{ color: COLORS.navy, fontWeight: 800 }}>₹54L</span>
          </div>
        </div>
      </div>
    </Frame>
  )
}

export const SALES_TAB_MOCKUPS = {
  salesGstInvoicing: GstInvoicingMockup,
  salesIndianPayments: IndianPaymentsMockup,
  salesTemplateLibrary: TemplateLibraryMockup,
  salesOnboardingSetup: OnboardingSetupMockup,
  salesPricingPlans: PricingPlansMockup,
  salesTeamDashboard: TeamDashboardMockup,
  salesAutomationRules: AutomationRulesMockup,
  salesActivityFeed: ActivityFeedMockup,
  salesLeadScoring: LeadScoringMockup,
  salesNurtureCadence: NurtureCadenceMockup,
  salesForecastScenarios: ForecastScenariosMockup,
}
