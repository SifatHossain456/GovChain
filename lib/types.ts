export type ProposalStatus = 'active' | 'passed' | 'failed' | 'pending' | 'cancelled'
export type VoteChoice = 'for' | 'against' | 'abstain'
export type ProposalType = 'governance' | 'treasury' | 'protocol' | 'social'

export interface Vote {
  id: string
  voter: string
  ens?: string
  choice: VoteChoice
  weight: number
  timestamp: string
  reason?: string
}

export interface Proposal {
  id: string
  gip: number
  title: string
  description: string
  proposer: string
  proposerEns?: string
  status: ProposalStatus
  type: ProposalType
  createdAt: string
  startDate: string
  endDate: string
  votes: { for: number; against: number; abstain: number }
  quorumRequired: number
  recentVotes: Vote[]
  tags?: string[]
}

export interface TreasuryToken {
  symbol: string
  name: string
  amount: number
  price: number
  change24h: number
  value: number
  allocation: number
  color: string
}

export interface TreasuryTx {
  id: string
  type: 'inflow' | 'outflow' | 'swap'
  token: string
  amount: number
  value: number
  timestamp: string
  txHash: string
  description: string
}

export interface Member {
  address: string
  ens?: string
  votingPower: number
  powerPercent: number
  delegating?: string
  delegators: number
  proposalsCreated: number
  votesParticipated: number
  participationRate: number
  joinedAt: string
}

export interface Activity {
  id: string
  type: 'vote' | 'proposal' | 'delegate' | 'treasury'
  description: string
  actor: string
  actorEns?: string
  timestamp: string
  proposalId?: string
}

export interface DAOStats {
  totalProposals: number
  activeProposals: number
  totalMembers: number
  treasuryValue: number
  treasuryChange24h: number
  averageParticipation: number
  totalVotesCast: number
  passRate: number
}
