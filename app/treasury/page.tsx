'use client'
import { TREASURY_TOKENS, TREASURY_TXS, TREASURY_VALUE, DAO_STATS } from '@/lib/data'
import { formatCurrency, formatTokenAmount, timeAgo } from '@/lib/utils'
import { AreaTreasuryChart, AllocationPieChart } from '@/components/TreasuryChart'

export default function TreasuryPage() {
  return (
    <div className="anim-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Treasury</h1>
          <p className="page-sub">Multi-asset DAO treasury overview</p>
        </div>
      </div>

      {/* Hero */}
      <div className="card-glass" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
        <div>
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6 }}>Total Value</p>
          <div style={{ fontSize: 40, fontWeight: 900, color: 'var(--t1)', letterSpacing: '-.03em', lineHeight: 1 }}>
            {formatCurrency(TREASURY_VALUE)}
          </div>
          <p style={{ marginTop: 8, fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>
            ↑ +{DAO_STATS.treasuryChange24h}% today
          </p>
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
          {[
            { label: 'Assets',       value: TREASURY_TOKENS.length },
            { label: 'Monthly Rev.', value: '~$124K'               },
            { label: 'Runway',       value: '∞'                    },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--t1)' }}>{s.value}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--t3)', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, marginBottom: 20 }}>
        {/* Chart */}
        <div className="card">
          <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 16 }}>30-day Treasury Value</h2>
          <AreaTreasuryChart />
        </div>

        {/* Allocation pie */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 4, alignSelf: 'flex-start' }}>Allocation</h2>
          <AllocationPieChart />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, alignSelf: 'stretch' }}>
            {TREASURY_TOKENS.map(t => (
              <div key={t.symbol} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: t.color, flexShrink: 0 }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--t2)', flex: 1 }}>{t.symbol}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--t3)' }}>{t.allocation.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Holdings table */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 16 }}>Holdings</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Asset</th>
              <th style={{ textAlign: 'right' }}>Balance</th>
              <th style={{ textAlign: 'right' }}>Price</th>
              <th style={{ textAlign: 'right' }}>24h</th>
              <th style={{ textAlign: 'right' }}>Value</th>
              <th style={{ textAlign: 'right' }}>Allocation</th>
            </tr>
          </thead>
          <tbody>
            {TREASURY_TOKENS.map(t => (
              <tr key={t.symbol}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${t.color}22`, border: `1.5px solid ${t.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: t.color, flexShrink: 0 }}>
                      {t.symbol.slice(0,2)}
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, color: 'var(--t1)', fontSize: 13 }}>{t.symbol}</p>
                      <p style={{ fontSize: 11, color: 'var(--t3)' }}>{t.name}</p>
                    </div>
                  </div>
                </td>
                <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--t1)' }}>
                  {formatTokenAmount(t.amount)}
                </td>
                <td style={{ textAlign: 'right' }}>
                  ${t.price >= 1 ? t.price.toLocaleString() : t.price.toFixed(4)}
                </td>
                <td style={{ textAlign: 'right', fontWeight: 700, color: t.change24h >= 0 ? 'var(--green)' : 'var(--red)' }}>
                  {t.change24h >= 0 ? '+' : ''}{t.change24h.toFixed(1)}%
                </td>
                <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--t1)' }}>
                  {formatCurrency(t.value)}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end' }}>
                    <div style={{ width: 50, height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${t.allocation}%`, background: t.color, borderRadius: 99 }} />
                    </div>
                    <span style={{ fontWeight: 700, color: 'var(--t2)', fontSize: 12, minWidth: 32, textAlign: 'right' }}>
                      {t.allocation.toFixed(1)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transactions */}
      <div className="card">
        <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', marginBottom: 16 }}>Recent Transactions</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Description</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th style={{ textAlign: 'right' }}>Value</th>
              <th style={{ textAlign: 'right' }}>Time</th>
            </tr>
          </thead>
          <tbody>
            {TREASURY_TXS.map(tx => {
              const typeConfig = {
                inflow:  { color: 'var(--green)', label: '↓ In',   bg: 'rgba(34,197,94,0.12)'   },
                outflow: { color: 'var(--red)',   label: '↑ Out',  bg: 'rgba(248,113,113,0.12)' },
                swap:    { color: 'var(--blue)',  label: '⇄ Swap', bg: 'rgba(96,165,250,0.12)'  },
              }[tx.type]
              return (
                <tr key={tx.id}>
                  <td>
                    <span className="badge" style={{ color: typeConfig.color, background: typeConfig.bg }}>
                      {typeConfig.label}
                    </span>
                  </td>
                  <td style={{ color: 'var(--t1)', fontWeight: 600 }}>{tx.description}</td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--t1)' }}>
                    {formatTokenAmount(tx.amount)} {tx.token}
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: typeConfig.color }}>
                    {tx.type === 'outflow' ? '-' : '+'}{formatCurrency(tx.value)}
                  </td>
                  <td style={{ textAlign: 'right' }}>{timeAgo(tx.timestamp)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
