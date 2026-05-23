'use client'
import Link from 'next/link'
import { PROPOSALS, DAO_STATS, ACTIVITIES } from '@/lib/data'
import { formatCurrency, formatNumber, timeAgo, STATUS_CONFIG } from '@/lib/utils'
import ProposalCard from '@/components/ProposalCard'
import { AreaTreasuryChart } from '@/components/TreasuryChart'

function StatCard({ label, value, sub, icon, accent }: { label: string; value: string; sub?: string; icon: React.ReactNode; accent?: string }) {
  return (
    <div className="stat-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p className="stat-label">{label}</p>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: accent ? `${accent}18` : 'rgba(124,111,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent ?? 'var(--accent-2)' }}>
          {icon}
        </div>
      </div>
      <p className="stat-value">{value}</p>
      {sub && <p className="stat-sub">{sub}</p>}
    </div>
  )
}

const ACTIVITY_ICONS = {
  vote:     { color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', icon: '✓' },
  proposal: { color: '#60a5fa', bg: 'rgba(96,165,250,0.12)',  icon: '📄' },
  delegate: { color: '#34d399', bg: 'rgba(52,211,153,0.12)',  icon: '→' },
  treasury: { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',  icon: '$' },
}

export default function DashboardPage() {
  const active = PROPOSALS.filter(p => p.status === 'active')

  return (
    <div className="anim-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title gradient-text">Dashboard</h1>
          <p className="page-sub">GovChain DAO · Governance Overview</p>
        </div>
        <Link href="/proposals">
          <button className="btn-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Proposal
          </button>
        </Link>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        <StatCard
          label="Treasury Value"
          value={formatCurrency(DAO_STATS.treasuryValue)}
          sub={`+${DAO_STATS.treasuryChange24h}% today`}
          accent="var(--green)"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>}
        />
        <StatCard
          label="Active Proposals"
          value={String(DAO_STATS.activeProposals)}
          sub={`${DAO_STATS.totalProposals} total proposals`}
          accent="var(--amber)"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>}
        />
        <StatCard
          label="DAO Members"
          value={formatNumber(DAO_STATS.totalMembers)}
          sub={`${DAO_STATS.averageParticipation}% avg participation`}
          accent="var(--blue)"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
        />
        <StatCard
          label="Pass Rate"
          value={`${DAO_STATS.passRate}%`}
          sub={`${formatNumber(DAO_STATS.totalVotesCast)} total votes cast`}
          accent="var(--accent-2)"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Treasury chart */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)' }}>Treasury · 30 days</h2>
                <p style={{ fontSize: 12, color: 'var(--t3)', marginTop: 2 }}>
                  <span style={{ color: 'var(--green)', fontWeight: 700 }}>+{DAO_STATS.treasuryChange24h}%</span> today
                </p>
              </div>
              <Link href="/treasury">
                <button className="btn-ghost" style={{ fontSize: 11 }}>
                  View treasury
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </button>
              </Link>
            </div>
            <AreaTreasuryChart />
          </div>

          {/* Active proposals */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)' }}>Active Proposals</h2>
              <Link href="/proposals">
                <button className="btn-ghost" style={{ fontSize: 11 }}>
                  All proposals
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </button>
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {active.map(p => <ProposalCard key={p.id} proposal={p} />)}
            </div>
          </div>
        </div>

        {/* Right column — activity feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: '18px 18px' }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 12 }}>Recent Activity</h2>
            {ACTIVITIES.map(a => {
              const cfg = ACTIVITY_ICONS[a.type]
              return (
                <div key={a.id} className="activity-item">
                  <div className="activity-icon" style={{ background: cfg.bg, color: cfg.color, fontSize: 12, fontWeight: 800 }}>
                    {cfg.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12, color: 'var(--t2)', lineHeight: 1.4 }}>{a.description}</p>
                    <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 600 }}>
                      {a.actorEns ?? `${a.actor.slice(0,8)}…`} · {timeAgo(a.timestamp)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Proposal status breakdown */}
          <div className="card" style={{ padding: '18px 18px' }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 14 }}>Proposal Status</h2>
            {(['active', 'passed', 'failed', 'pending'] as const).map(s => {
              const count = PROPOSALS.filter(p => p.status === s).length
              const cfg   = STATUS_CONFIG[s]
              return (
                <div key={s} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.color }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--t2)' }}>{cfg.label}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 80, height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${(count / PROPOSALS.length) * 100}%`, background: cfg.color, borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--t3)', minWidth: 14, textAlign: 'right' }}>{count}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
