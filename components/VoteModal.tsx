'use client'
import { useState } from 'react'
import type { Proposal, VoteChoice } from '@/lib/types'
import { CHOICE_CONFIG, votePct } from '@/lib/utils'

interface Props {
  proposal: Proposal
  onClose: () => void
  onVote:  (choice: VoteChoice, reason: string) => void
}

export default function VoteModal({ proposal, onClose, onVote }: Props) {
  const [choice, setChoice] = useState<VoteChoice | null>(null)
  const [reason, setReason] = useState('')
  const [step,   setStep]   = useState<'pick' | 'confirm' | 'done'>('pick')

  const pct = votePct(proposal.votes)

  const handleSubmit = () => {
    if (!choice) return
    onVote(choice, reason)
    setStep('done')
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 3 }}>
              GIP-{proposal.gip} · Cast Vote
            </p>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--t1)', lineHeight: 1.3, maxWidth: 360 }}>
              {proposal.title}
            </h2>
          </div>
          <button className="btn-icon" onClick={onClose} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {step === 'done' ? (
          <div className="modal-body" style={{ alignItems: 'center', padding: '40px 22px', textAlign: 'center' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--t1)' }}>Vote cast!</h3>
            <p style={{ fontSize: 13, color: 'var(--t3)', marginTop: 6 }}>
              Your vote has been recorded on-chain. Thank you for participating.
            </p>
            <button className="btn-primary" style={{ marginTop: 20 }} onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div className="modal-body">
              <div style={{ background: 'var(--bg-surface)', borderRadius: 12, padding: '12px 14px', display: 'flex', gap: 20 }}>
                {[
                  { label: 'For',     pct: pct.for,     color: 'var(--green)' },
                  { label: 'Against', pct: pct.against, color: 'var(--red)'   },
                  { label: 'Abstain', pct: pct.abstain, color: 'var(--t3)'    },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.pct}%</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--t3)' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <div>
                <p className="field-label">Your vote</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['for', 'against', 'abstain'] as VoteChoice[]).map(c => {
                    const cfg = CHOICE_CONFIG[c]
                    const selected = choice === c
                    return (
                      <button
                        key={c}
                        className="btn-vote"
                        style={{
                          color:       selected ? cfg.color : 'var(--t3)',
                          borderColor: selected ? cfg.color : 'var(--border-2)',
                          background:  selected ? cfg.bg    : 'transparent',
                        }}
                        onClick={() => setChoice(c)}
                      >
                        {c === 'for'     && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>}
                        {c === 'against' && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>}
                        {c === 'abstain' && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>}
                        {cfg.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="field-label">Reason (optional)</p>
                <textarea
                  className="field-textarea"
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  placeholder="Share why you're voting this way…"
                  rows={3}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-ghost" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
              <button
                className="btn-primary"
                style={{ flex: 2, justifyContent: 'center', opacity: choice ? 1 : 0.5, cursor: choice ? 'pointer' : 'default' }}
                onClick={handleSubmit}
                disabled={!choice}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                Cast Vote
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
