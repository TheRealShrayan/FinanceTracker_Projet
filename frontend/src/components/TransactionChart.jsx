import { useMemo } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import { format, parseISO } from 'date-fns'

export default function TransactionChart({ transactions }) {
  const chartData = useMemo(() => {
    if (!transactions || transactions.length === 0) return []
    
    
    const grouped = transactions.reduce((acc, curr) => {
      const date = curr.date 
      if (!acc[date]) {
        acc[date] = { date, income: 0, expense: 0 }
      }
      
      const amount = parseFloat(curr.amount)
      if (curr.category === 'Income') {
        acc[date].income += amount
      } else {
        acc[date].expense += amount
      }
      return acc
    }, {})

    
    return Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date))
  }, [transactions])

  if (chartData.length === 0) {
    return (
      <div className="h-72 flex items-center justify-center text-text-muted">
        Not enough data to display chart.
      </div>
    )
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-border p-3 rounded-lg shadow-xl">
          <p className="text-text-main font-medium mb-2">{format(parseISO(label), 'MMM dd, yyyy')}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-text-muted capitalize">{entry.name}:</span>
              <span className="font-semibold" style={{ color: entry.color }}>
                ₹{entry.value.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="h-72 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f87171" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2e303a" vertical={false} />
          <XAxis 
            dataKey="date" 
            stroke="#9ca3af" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => format(parseISO(val), 'MMM dd')}
          />
          <YAxis 
            stroke="#9ca3af" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => `₹${val}`}
          />
          <Tooltip trigger="click" content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="income" 
            stroke="#4ade80" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorIncome)" 
            name="Income"
          />
          <Area 
            type="monotone" 
            dataKey="expense" 
            stroke="#f87171" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorExpense)" 
            name="Expense"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
