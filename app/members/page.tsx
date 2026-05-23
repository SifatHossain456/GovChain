'use client'
import { useState } from 'react'
import { MEMBERS } from '@/lib/data'
import { formatAddress, formatNumber } from '@/lib/utils'

export default function MembersPage() {
  const [delegating, setDelegating] = useState<string | null>(null)
  const [delegated,  setDelegated]  = useState<string | null>(null)

  const handleDelegate = (address: string) => {
    setDelegating(address)
  }
  const confirmDelegate = () => {
    setDelegated(delegating)
    setDelegating(null)
  }

  return (
    <div className="anim-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Members</h1>
          <p className="page-sub">{MEMBERS.length} top delegates · 1,847 total members</p>
        </div>
      </div>

      {delegated && (
        <div style={{ marginBottom: 20, padding: '12px 16px', borderRadius: 12, background: 'var(--accent-dim)', border: '1px solid rgba(124,111,241,0.3)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-2)" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-2)' }}>
            Delegated to {MEMBERS.find(m => m.address === delegated)?.ens ?? formatAddress(delegated)}
          </span>
          <button
            style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: 'var(--t3)', background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => setDelegated(null)}
          >
            Revoke
          </button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20 }}>
        {/* Leaderboard */}
        <div className="card">
          <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 16 }}>Voting Power Leaderboard</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Member</th>
                <th style={{ textAlign: 'right' }}>Voting Power</th>
                <th style={{ textAlign: 'right' }}>Share</th>
                <th style={{ textAlign: 'right' }}>Participation</th>
                <th style={{ textAlign: 'right' }}>Proposals</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {MEMBERS.map((m, i) => (
                <tr key={m.address}>
                  <td style={{ fontWeight: 800, color: i < 3 ? 'var(--amber)' : 'var(--t4)', fontSize: i < 3 ? 13 : 12 }}>
                    {i < 3 ? ['🥇','🥈','🥉'][i] : i + 1}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: `hsl(${(parseInt(m.address.slice(2, 8), 16) % 360)},55%,30%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: '#fff', flexShrink: 0 }}>
                        {(m.ens ?? m.address).slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p style={{ fontWeight: 700, color: 'var(--t1)', fontSize: 13 }}>
                          {m.ens ?? formatAddress(m.address)}
                        </p>
                        {m.delegators > 0 && (
                          <p style={{ fontSize: 10, color: 'var(--t3)', fontWeight: 600 }}>{m.delegators} delegators</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--t1)' }}>
                    {formatNumber(m.votingPower)} GCH
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end' }}>
                      <div style={{ width: 40, height: 3, borderRadius: 99, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${m.powerPercent * 3}%`, background: 'var(--accent)', borderRadius: 99 }} />
                      </div>
                      <span style={{ fontWeight: 700, fontSize: 12 }}>{m.powerPercent.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span style={{ fontWeight: 700, color: m.participationRate >= 80 ? 'var(--green)' : m.participationRate >= 50 ? 'var(--amber)' : 'var(--red)' }}>
                      {m.participationRate}%
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}>{m.proposalsCreated}</td>
                  <td>
                    <button
                      className="btn-ghost"
                      style={{ fontSize: 11, padding: '4px 9px', opacity: delegated === m.address ? 0.5 : 1 }}
                      onClick={() => handleDelegate(m.address)}
                      disabled={delegated === m.address}
                    >
                      {delegated === m.address ? 'Delegated' : 'Delegate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h2 style={{ fontSize: 13, fontWeight: 700, color: 'var(--t1)', marginBottom: 14 }}>Delegation</h2>
            <p style={{ fontSize: 12, color: 'var(--t3)', lineHeight: 1.6, marginBottom: 14 }}>
              Delegate your voting power to a trusted member. You can revoke delegation at any time.
            </p>
            {delegated ? (
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)', marginBottom: 8 }}>
                  ✓ Currently delegating to:
                </p>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-2)' }}>
                  {MEMBERS.find(m => m.address === delegated)?.ens ?? formatAddress(delegated)}
                </p>
                <button className="btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }} onClick={() => setDelegated(null)}>
                  Revoke Delegation
                </button>
              </div>
            ) : (
              <p style={{ fontSize: 12, color: 'var(--t4)', fontStyle: 'italic' }}>No active delegation</p>
            )}
          </div>

          <div className="card">
            <h2 style={{ fontSize: 13, fontWeight: 700, color: 'var(--t1)', marginBottom: 14 }}>Network Stats</h2>
            {[
              { label: 'Total Members',     value: '1,847'  },
              { label: 'Active Delegators', value: '284'    },
              { label: 'Avg Participation', value: '68%'    },
              { label: 'Total GCH Staked',  value: '18.5M'  },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 12, color: 'var(--t3)', fontWeight: 600 }}>{s.label}</span>
                <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--t1)' }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Delegate confirm modal */}
      {delegating && (
        <div className="modal-backdrop" onClick={() => setDelegating(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--t1)' }}>Confirm Delegation</h2>
              <button className="btn-icon" onClick={() => setDelegating(null)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: 13, color: 'var(--t2)', lineHeight: 1.6 }}>
                You are delegating your voting power to{' '}
                <strong style={{ color: 'var(--accent-2)' }}>
                  {MEMBERS.find(m => m.address === delegating)?.ens ?? formatAddress(delegating)}
                </strong>.
                They will vote on your behalf until you revoke this delegation.
              </p>
              <div style={{ background: 'var(--bg-surface)', borderRadius: 10, padding: '12px 14px' }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--t3)', marginBottom: 2 }}>Delegatee</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--t1)' }}>
                  {MEMBERS.find(m => m.address === delegating)?.ens ?? formatAddress(delegating)}
                </p>
                <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 4 }}>
                  {MEMBERS.find(m => m.address === delegating)?.participationRate}% participation rate ·{' '}
                  {MEMBERS.find(m => m.address === delegating)?.votesParticipated} votes cast
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" style={{ flex: 1 }} onClick={() => setDelegating(null)}>Cancel</button>
              <button className="btn-primary" style={{ flex: 2, justifyContent: 'center' }} onClick={confirmDelegate}>
                Confirm Delegation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
