'use client'
import { useState } from 'react'
import Link from 'next/link'
import type { Proposal, VoteChoice } from '@/lib/types'
import { STATUS_CONFIG, TYPE_CONFIG, CHOICE_CONFIG, timeRemaining, timeAgo, formatNumber, voteTotal, quorumPct, votePct } from '@/lib/utils'
import VoteBar  from './VoteBar'
import VoteModal from './VoteModal'

interface Props { proposal: Proposal }

export default function ProposalDetail({ proposal }: Props) {
  const [showVote, setShowVote] = useState(false)
  const [castVote, setCastVote] = useState<VoteChoice | null>(null)

  const sc    = STATUS_CONFIG[proposal.status]
  const tc    = TYPE_CONFIG[proposal.type]
  const total = voteTotal(proposal.votes)
  const pct   = votePct(proposal.votes)
  const qPct  = quorumPct(proposal.votes, proposal.quorumRequired)

  const handleVote = (choice: VoteChoice) => {
    setCastVote(choice)
    setShowVote(false)
  }

  return (
    <div className="anim-fade-in">
      <div style={{ marginBottom: 20 }}>
        <Link href="/proposals" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: 'var(--t3)', textDecoration: 'none', marginBottom: 16 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          Back to proposals
        </Link>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--t3)' }}>GIP-{proposal.gip}</span>
              <span className="badge" style={{ color: tc.color, background: `${tc.color}18` }}>{tc.label}</span>
              <span className="badge" style={{ color: sc.color, background: sc.bg }}>
                <span className="badge-dot" />{sc.label}
              </span>
              {proposal.tags?.map(t => <span key={t} className="tag">{t}</span>)}
            </div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--t1)', lineHeight: 1.3, letterSpacing: '-.02em' }}>
              {proposal.title}
            </h1>
            <p style={{ fontSize: 12, color: 'var(--t3)', marginTop: 6 }}>
              Proposed by{' '}
              <span style={{ color: 'var(--accent-2)', fontWeight: 700 }}>
                {proposal.proposerEns ?? `${proposal.proposer.slice(0, 10)}…`}
              </span>
              {' · '}
              {new Date(proposal.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          {proposal.status === 'active' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--amber)', textAlign: 'right' }}>
                ⏱ {timeRemaining(proposal.endDate)}
              </div>
              {castVote ? (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 10, background: CHOICE_CONFIG[castVote].bg, color: CHOICE_CONFIG[castVote].color, fontSize: 13, fontWeight: 700, border: `1px solid ${CHOICE_CONFIG[castVote].color}40` }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Voted {CHOICE_CONFIG[castVote].label}
                </div>
              ) : (
                <button className="btn-primary" onClick={() => setShowVote(true)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                  Cast Vote
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        {/* Left — description */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 14 }}>Description</h2>
            <div style={{ fontSize: 14, color: 'var(--t2)', lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>
              {proposal.description}
            </div>
          </div>

          {proposal.recentVotes.length > 0 && (
            <div className="card">
              <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 14 }}>
                Recent Votes <span style={{ fontWeight: 400, color: 'var(--t3)', fontSize: 12 }}>({formatNumber(total)} total)</span>
              </h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Voter</th>
                    <th>Vote</th>
                    <th style={{ textAlign: 'right' }}>Weight</th>
                    <th style={{ textAlign: 'right' }}>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {proposal.recentVotes.map(v => {
                    const cc = CHOICE_CONFIG[v.choice]
                    return (
                      <tr key={v.id}>
                        <td>
                          <span style={{ fontWeight: 700, color: 'var(--t1)' }}>
                            {v.ens ?? `${v.voter.slice(0, 8)}…${v.voter.slice(-4)}`}
                          </span>
                          {v.reason && (
                            <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 2, lineClamp: 1 }}>"{v.reason}"</p>
                          )}
                        </td>
                        <td>
                          <span className="badge" style={{ color: cc.color, background: cc.bg }}>{cc.label}</span>
                        </td>
                        <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--t1)' }}>
                          {formatNumber(v.weight)}
                        </td>
                        <td style={{ textAlign: 'right' }}>{timeAgo(v.timestamp)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h2 style={{ fontSize: 13, fontWeight: 700, color: 'var(--t1)', marginBottom: 14 }}>Vote Breakdown</h2>
            <VoteBar proposal={proposal} />

            <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)', display: 'flex', gap: 12 }}>
              {[
                { label: 'For',     val: pct.for,     count: formatNumber(proposal.votes.for),     color: 'var(--green)' },
                { label: 'Against', val: pct.against, count: formatNumber(proposal.votes.against), color: 'var(--red)'   },
                { label: 'Abstain', val: pct.abstain, count: formatNumber(proposal.votes.abstain), color: 'var(--t3)'    },
              ].map(s => (
                <div key={s.label} style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.val}%</div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--t3)', marginTop: 1 }}>{s.count} GCH</div>
                  <div style={{ fontSize: 10, color: 'var(--t4)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 style={{ fontSize: 13, fontWeight: 700, color: 'var(--t1)', marginBottom: 14 }}>Timeline</h2>
            {[
              { label: 'Created',      date: proposal.createdAt, done: true },
              { label: 'Voting opens', date: proposal.startDate,  done: new Date(proposal.startDate) <= new Date() },
              { label: 'Voting closes', date: proposal.endDate,   done: new Date(proposal.endDate) <= new Date() },
            ].map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 14, alignItems: 'flex-start' }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', flexShrink: 0, marginTop: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: step.done ? 'var(--accent-dim)' : 'rgba(255,255,255,0.05)', border: `2px solid ${step.done ? 'var(--accent)' : 'var(--border-2)'}` }}>
                  {step.done && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--accent-2)" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                </div>
                <div>
                  <p style={{ fontSize: 12, fontWeight: 700, color: step.done ? 'var(--t1)' : 'var(--t3)' }}>{step.label}</p>
                  <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 1 }}>
                    {new Date(step.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <h2 style={{ fontSize: 13, fontWeight: 700, color: 'var(--t1)', marginBottom: 12 }}>Quorum</h2>
            <div style={{ fontSize: 24, fontWeight: 800, color: qPct >= 100 ? 'var(--green)' : 'var(--t1)', marginBottom: 6 }}>
              {qPct}%
            </div>
            <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 99, overflow: 'hidden', marginBottom: 8 }}>
              <div style={{ height: '100%', width: `${Math.min(100, qPct)}%`, background: qPct >= 100 ? 'var(--green)' : 'var(--accent)', borderRadius: 99, transition: 'width .6s' }} />
            </div>
            <p style={{ fontSize: 11, color: 'var(--t3)', fontWeight: 600 }}>
              {formatNumber(voteTotal(proposal.votes))} / {formatNumber(proposal.quorumRequired)} GCH required
            </p>
          </div>
        </div>
      </div>

      {showVote && (
        <VoteModal
          proposal={proposal}
          onClose={() => setShowVote(false)}
          onVote={handleVote}
        />
      )}
    </div>
  )
}
