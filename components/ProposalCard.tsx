import Link from 'next/link'
import type { Proposal } from '@/lib/types'
import { STATUS_CONFIG, TYPE_CONFIG, timeRemaining, formatNumber } from '@/lib/utils'
import VoteBar from './VoteBar'

interface Props { proposal: Proposal }

export default function ProposalCard({ proposal }: Props) {
  const sc = STATUS_CONFIG[proposal.status]
  const tc = TYPE_CONFIG[proposal.type]

  return (
    <Link href={`/proposals/${proposal.id}`} className="proposal-card anim-fade-up">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--t3)' }}>GIP-{proposal.gip}</span>
            <span className="badge" style={{ color: tc.color, background: `${tc.color}18` }}>
              {tc.label}
            </span>
            <span className="badge" style={{ color: sc.color, background: sc.bg }}>
              <span className="badge-dot" />
              {sc.label}
            </span>
            {proposal.tags?.includes('urgent') && (
              <span className="badge" style={{ color: 'var(--red)', background: 'rgba(248,113,113,0.12)' }}>
                ⚡ Urgent
              </span>
            )}
          </div>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', lineHeight: 1.4 }}>
            {proposal.title}
          </h3>
          <p style={{ fontSize: 12, color: 'var(--t3)', marginTop: 4 }}>
            by {proposal.proposerEns ?? `${proposal.proposer.slice(0,8)}…`}
          </p>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          {proposal.status === 'active' && (
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--amber)' }}>
              {timeRemaining(proposal.endDate)}
            </div>
          )}
          <div style={{ fontSize: 11, color: 'var(--t3)', marginTop: 2 }}>
            {formatNumber(proposal.votes.for + proposal.votes.against + proposal.votes.abstain)} votes
          </div>
        </div>
      </div>

      <VoteBar proposal={proposal} compact />
    </Link>
  )
}
