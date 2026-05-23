import { PROPOSALS } from '@/lib/data'
import ProposalDetailClient from '@/components/ProposalDetail'
import { notFound } from 'next/navigation'

export default async function ProposalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const proposal = PROPOSALS.find(p => p.id === id)
  if (!proposal) notFound()
  return <ProposalDetailClient proposal={proposal} />
}

export function generateStaticParams() {
  return PROPOSALS.map(p => ({ id: p.id }))
}
