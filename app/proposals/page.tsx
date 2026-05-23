'use client'
import { useState, useMemo } from 'react'
import { PROPOSALS } from '@/lib/data'
import type { ProposalStatus } from '@/lib/types'
import ProposalCard from '@/components/ProposalCard'
import CreateProposalModal from '@/components/CreateProposalModal'
import type { ProposalType } from '@/lib/types'

const TABS: { key: ProposalStatus | 'all'; label: string }[] = [
  { key: 'all',     label: 'All'     },
  { key: 'active',  label: 'Active'  },
  { key: 'passed',  label: 'Passed'  },
  { key: 'failed',  label: 'Failed'  },
  { key: 'pending', label: 'Pending' },
]

export default function ProposalsPage() {
  const [filter,     setFilter]     = useState<ProposalStatus | 'all'>('all')
  const [search,     setSearch]     = useState('')
  const [showCreate, setShowCreate] = useState(false)

  const filtered = useMemo(() => {
    let list = PROPOSALS
    if (filter !== 'all') list = list.filter(p => p.status === filter)
    if (search.trim())    list = list.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    return list
  }, [filter, search])

  return (
    <div className="anim-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Proposals</h1>
          <p className="page-sub">{PROPOSALS.length} total · {PROPOSALS.filter(p => p.status === 'active').length} active</p>
        </div>
        <button className="btn-primary" onClick={() => setShowCreate(true)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Proposal
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <div className="filter-tabs">
          {TABS.map(t => (
            <button
              key={t.key}
              className={`filter-tab${filter === t.key ? ' active' : ''}`}
              onClick={() => setFilter(t.key)}
            >
              {t.label}
              {t.key !== 'all' && (
                <span style={{ marginLeft: 4, opacity: .7 }}>
                  {PROPOSALS.filter(p => p.status === t.key).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', marginLeft: 'auto' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--t3)" strokeWidth="2"
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className="search-input"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search proposals…"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--t4)" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          <h3>No proposals found</h3>
          <p>Try a different filter or search term</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(p => <ProposalCard key={p.id} proposal={p} />)}
        </div>
      )}

      {showCreate && (
        <CreateProposalModal
          onClose={() => setShowCreate(false)}
          onCreate={(_data: { title: string; description: string; type: ProposalType; duration: number }) => setShowCreate(false)}
        />
      )}
    </div>
  )
}
