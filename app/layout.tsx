import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import Navbar  from '@/components/Navbar'

export const metadata: Metadata = {
  title: { default: 'GovChain — DAO Governance', template: '%s — GovChain' },
  description: 'Decentralized governance platform — create proposals, vote on-chain, and shape the future of the GovChain protocol.',
  keywords: ['DAO', 'governance', 'on-chain voting', 'proposal', 'DeFi', 'blockchain', 'GovChain'],
  openGraph: {
    title: 'GovChain — DAO Governance',
    description: 'Create proposals, vote on-chain, and shape the future of the GovChain protocol.',
    type: 'website',
    siteName: 'GovChain',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GovChain — DAO Governance',
    description: 'On-chain voting and decentralized governance for the GovChain protocol.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Sidebar />
          <div className="main-area">
            <Navbar />
            <main className="page-content">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
