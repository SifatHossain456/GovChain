import { votePct, quorumPct } from '@/lib/utils'
import type { Proposal } from '@/lib/types'

interface Props {
  proposal: Proposal
  compact?: boolean
}

export default function VoteBar({ proposal, compact }: Props) {
  const pct    = votePct(proposal.votes)
  const qPct   = quorumPct(proposal.votes, proposal.quorumRequired)
  const reached = qPct >= 100

  if (compact) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ display: 'flex', height: 5, borderRadius: 99, overflow: 'hidden', background: 'rgba(255,255,255,0.07)' }}>
          <div style={{ width: `${pct.for}%`,     background: 'var(--green)', transition: 'width .6s' }} />
          <div style={{ width: `${pct.against}%`, background: 'var(--red)',   transition: 'width .6s' }} />
          <div style={{ width: `${pct.abstain}%`, background: 'var(--t4)',    transition: 'width .6s' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700 }}>
          <span style={{ color: 'var(--green)' }}>{pct.for}% For</span>
          <span style={{ color: 'var(--red)'   }}>{pct.against}% Against</span>
        </div>
      </div>
    )
  }

  return (
    <div className="vote-bar-wrap">
      {[
        { label: 'For',     value: pct.for,     color: 'var(--green)' },
        { label: 'Against', value: pct.against,  color: 'var(--red)'   },
        { label: 'Abstain', value: pct.abstain,  color: 'var(--t3)'    },
      ].map(row => (
        <div className="vote-bar-row" key={row.label}>
          <span className="vote-bar-label">{row.label}</span>
          <div className="vote-bar-track">
            <div className="vote-bar-fill" style={{ width: `${row.value}%`, background: row.color }} />
          </div>
          <span className="vote-bar-pct">{row.value}%</span>
        </div>
      ))}

      <div className="quorum-wrap" style={{ marginTop: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700, color: reached ? 'var(--green)' : 'var(--t3)' }}>
          <span>Quorum {reached ? '✓ Reached' : `${qPct}%`}</span>
          <span style={{ color: 'var(--t3)' }}>Required: {(proposal.quorumRequired / 1_000_000).toFixed(1)}M GCH</span>
        </div>
        <div className="quorum-track">
          <div className="quorum-fill" style={{ width: `${qPct}%`, background: reached ? 'var(--green)' : 'var(--accent)' }} />
        </div>
      </div>
    </div>
  )
}
