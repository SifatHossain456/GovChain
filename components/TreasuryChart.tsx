'use client'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Tooltip as PieTooltip } from 'recharts'
import { TREASURY_HISTORY, TREASURY_TOKENS } from '@/lib/data'
import { formatCurrency } from '@/lib/utils'

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { value: number }[] }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-2)', borderRadius: 10, padding: '8px 12px', fontSize: 12, fontWeight: 700, color: 'var(--t1)' }}>
      {formatCurrency(payload[0].value)}
    </div>
  )
}

const PieCustomTooltip = ({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-2)', borderRadius: 10, padding: '8px 12px', fontSize: 12, fontWeight: 700, color: 'var(--t1)' }}>
      {payload[0].name}: {payload[0].value.toFixed(1)}%
    </div>
  )
}

export function AreaTreasuryChart() {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <AreaChart data={TREASURY_HISTORY} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="tGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#7c6ff1" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#7c6ff1" stopOpacity={0}   />
          </linearGradient>
        </defs>
        <XAxis dataKey="date" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={5} />
        <YAxis hide />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#7c6ff1"
          strokeWidth={2}
          fill="url(#tGrad)"
          dot={false}
          activeDot={{ r: 4, fill: '#a78bfa', strokeWidth: 0 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function AllocationPieChart() {
  const data = TREASURY_TOKENS.map(t => ({ name: t.symbol, value: t.allocation, color: t.color }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={85}
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} stroke="transparent" />
          ))}
        </Pie>
        <PieTooltip content={<PieCustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  )
}
