import { ProposalStatus, VoteChoice, ProposalType } from './types'

export function formatAddress(addr: string): string {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`
}

export function formatNumber(n: number, decimals = 0): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}K`
  return n.toFixed(decimals)
}

export function formatCurrency(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000)     return `$${(n / 1_000).toFixed(1)}K`
  return `$${n.toFixed(2)}`
}

export function formatTokenAmount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}K`
  return n.toFixed(2)
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins  = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days  = Math.floor(diff / 86400000)
  if (mins < 2)   return 'just now'
  if (mins < 60)  return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export function timeRemaining(isoEnd: string): string {
  const diff = new Date(isoEnd).getTime() - Date.now()
  if (diff <= 0) return 'Ended'
  const hours = Math.floor(diff / 3600000)
  const days  = Math.floor(diff / 86400000)
  if (hours < 24) return `${hours}h left`
  return `${days}d left`
}

export function voteTotal(votes: { for: number; against: number; abstain: number }): number {
  return votes.for + votes.against + votes.abstain
}

export function votePct(votes: { for: number; against: number; abstain: number }) {
  const total = voteTotal(votes)
  if (!total) return { for: 0, against: 0, abstain: 0 }
  return {
    for:     Math.round((votes.for     / total) * 100),
    against: Math.round((votes.against / total) * 100),
    abstain: Math.round((votes.abstain / total) * 100),
  }
}

export function quorumPct(votes: { for: number; against: number; abstain: number }, required: number): number {
  return Math.min(100, Math.round((voteTotal(votes) / required) * 100))
}

export const STATUS_CONFIG: Record<ProposalStatus, { label: string; color: string; bg: string }> = {
  active:    { label: 'Active',    color: '#22c55e', bg: 'rgba(34,197,94,0.12)'    },
  passed:    { label: 'Passed',    color: '#60a5fa', bg: 'rgba(96,165,250,0.12)'   },
  failed:    { label: 'Failed',    color: '#f87171', bg: 'rgba(248,113,113,0.12)'  },
  pending:   { label: 'Pending',   color: '#fbbf24', bg: 'rgba(251,191,36,0.12)'   },
  cancelled: { label: 'Cancelled', color: '#6b7280', bg: 'rgba(107,114,128,0.12)'  },
}

export const TYPE_CONFIG: Record<ProposalType, { label: string; color: string }> = {
  governance: { label: 'Governance', color: '#a78bfa' },
  treasury:   { label: 'Treasury',   color: '#34d399' },
  protocol:   { label: 'Protocol',   color: '#60a5fa' },
  social:     { label: 'Social',     color: '#f472b6' },
}

export const CHOICE_CONFIG: Record<VoteChoice, { label: string; color: string; bg: string }> = {
  for:     { label: 'For',     color: '#22c55e', bg: 'rgba(34,197,94,0.12)'    },
  against: { label: 'Against', color: '#f87171', bg: 'rgba(248,113,113,0.12)'  },
  abstain: { label: 'Abstain', color: '#6b7280', bg: 'rgba(107,114,128,0.12)'  },
}
