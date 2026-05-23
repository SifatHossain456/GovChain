'use client'
import { useState } from 'react'
import type { ProposalType } from '@/lib/types'
import { TYPE_CONFIG } from '@/lib/utils'

interface Props {
  onClose: () => void
  onCreate: (data: { title: string; description: string; type: ProposalType; duration: number }) => void
}

export default function CreateProposalModal({ onClose, onCreate }: Props) {
  const [title,       setTitle]       = useState('')
  const [description, setDescription] = useState('')
  const [type,        setType]        = useState<ProposalType>('governance')
  const [duration,    setDuration]    = useState(7)
  const [step,        setStep]        = useState<'form' | 'done'>('form')

  const canSubmit = title.trim().length >= 10 && description.trim().length >= 30

  const handleCreate = () => {
    if (!canSubmit) return
    onCreate({ title, description, type, duration })
    setStep('done')
  }

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 560 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 2 }}>New Proposal</p>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--t1)' }}>Create GIP</h2>
          </div>
          <button className="btn-icon" onClick={onClose} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {step === 'done' ? (
          <div className="modal-body" style={{ alignItems: 'center', padding: '40px 22px', textAlign: 'center' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-2)" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--t1)' }}>Proposal submitted!</h3>
            <p style={{ fontSize: 13, color: 'var(--t3)', marginTop: 6 }}>
              GIP-26 is now pending. Voting begins in 24 hours after on-chain submission.
            </p>
            <button className="btn-primary" style={{ marginTop: 20 }} onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <div className="modal-body" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
              <div>
                <p className="field-label">Category</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {(Object.entries(TYPE_CONFIG) as [ProposalType, typeof TYPE_CONFIG[ProposalType]][]).map(([key, cfg]) => (
                    <button
                      key={key}
                      onClick={() => setType(key)}
                      style={{
                        padding: '5px 12px', borderRadius: 99, fontSize: 12, fontWeight: 700,
                        border: `1.5px solid ${type === key ? cfg.color : 'var(--border-2)'}`,
                        background: type === key ? `${cfg.color}18` : 'transparent',
                        color: type === key ? cfg.color : 'var(--t3)',
                        cursor: 'pointer', fontFamily: 'inherit',
                      }}
                    >
                      {cfg.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="field-label">Title</p>
                <input
                  className="field-input"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Proposal title (min 10 characters)"
                  maxLength={120}
                />
                {title.length > 0 && title.length < 10 && (
                  <p style={{ fontSize: 11, color: 'var(--red)', marginTop: 4 }}>Minimum 10 characters</p>
                )}
              </div>

              <div>
                <p className="field-label">Description</p>
                <textarea
                  className="field-textarea"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe your proposal in detail. Include rationale, implementation plan, and expected impact (min 30 characters)."
                  rows={6}
                />
              </div>

              <div>
                <p className="field-label">Voting Period</p>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[3, 5, 7, 14].map(d => (
                    <button
                      key={d}
                      onClick={() => setDuration(d)}
                      style={{
                        padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 700,
                        border: `1.5px solid ${duration === d ? 'var(--accent)' : 'var(--border-2)'}`,
                        background: duration === d ? 'var(--accent-dim)' : 'transparent',
                        color: duration === d ? 'var(--accent-2)' : 'var(--t3)',
                        cursor: 'pointer', fontFamily: 'inherit',
                      }}
                    >
                      {d}d
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.2)', borderRadius: 10, padding: '10px 14px' }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--amber)' }}>
                  ⚠ Requires 100,000 GCH voting power to submit a proposal on-chain
                </p>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-ghost" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
              <button
                className="btn-primary"
                style={{ flex: 2, justifyContent: 'center', opacity: canSubmit ? 1 : 0.5 }}
                onClick={handleCreate}
                disabled={!canSubmit}
              >
                Submit Proposal
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
