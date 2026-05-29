import type { Metadata } from 'next'
import { PROPOSALS } from '@/lib/data'
import ProposalDetailClient from '@/components/ProposalDetail'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const proposal = PROPOSALS.find(p => p.id === id)
  if (!proposal) return { title: 'Proposal Not Found' }
  return {
    title: `GIP-${proposal.gip}: ${proposal.title}`,
    description: proposal.description.replace(/\*\*[^*]+\*\*/g, '').replace(/\n+/g, ' ').slice(0, 160),
  }
}

export default async function ProposalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const proposal = PROPOSALS.find(p => p.id === id)
  if (!proposal) notFound()
  return <ProposalDetailClient proposal={proposal} />
}

export function generateStaticParams() {
  return PROPOSALS.map(p => ({ id: p.id }))
}
