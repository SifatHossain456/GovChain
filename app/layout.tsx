import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import Navbar  from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'GovChain — DAO Governance',
  description: 'Decentralized governance platform for the GovChain protocol',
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
