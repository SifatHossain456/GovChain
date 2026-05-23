'use client'
import { useState } from 'react'
import { formatAddress } from '@/lib/utils'

const MOCK_ADDRESS = '0xa0Ee7A142d267C1f36714E4a8F75612F20a79720'
const MOCK_POWER   = '890,000 GCH'

export default function Navbar() {
  const [connected, setConnected] = useState(false)

  return (
    <header className="navbar">
      <span className="nav-badge">Live</span>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        {connected && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 9, background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--accent-2)" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-2)' }}>{MOCK_POWER}</span>
            <div style={{ width: 1, height: 14, background: 'var(--border)' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--t3)' }}>voting power</span>
          </div>
        )}

        <button
          className={`wallet-btn${connected ? ' connected' : ''}`}
          onClick={() => setConnected(c => !c)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2"/>
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            {connected && <circle cx="17" cy="14" r="1.5" fill="currentColor"/>}
          </svg>
          {connected ? formatAddress(MOCK_ADDRESS) : 'Connect Wallet'}
        </button>
      </div>
    </header>
  )
}
