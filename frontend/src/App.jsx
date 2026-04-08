import { useState, useEffect } from 'react'
import axios from 'axios'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import TransactionChart from './components/TransactionChart'
import { Wallet, TrendingUp, TrendingDown, LayoutDashboard } from 'lucide-react'

const API_URL = `http://${window.location.hostname}:8000/api/transactions/`

function App() {
  const [transactions, setTransactions] = useState([])
  const [summary, setSummary] = useState({ total_income: 0, total_expense: 0, net_savings: 0 })
  const [dateRange, setDateRange] = useState({ start_date: '', end_date: '' })
  const [monthFilter, setMonthFilter] = useState('')

  const handleMonthChange = (e) => {
    const monthStr = e.target.value
    setMonthFilter(monthStr)
    
    if (!monthStr) {
      setDateRange({ start_date: '', end_date: '' })
      return
    }
    
    const [year, month] = monthStr.split('-')
    const start = `${year}-${month}-01`
    const lastDay = new Date(year, parseInt(month), 0).getDate()
    const end = `${year}-${month}-${String(lastDay).padStart(2, '0')}`
    
    setDateRange({ start_date: start, end_date: end })
  }

  const fetchTransactions = async () => {
    try {
      let url = `${API_URL}summary/`
      const params = new URLSearchParams()
      if (dateRange.start_date) params.append('start_date', dateRange.start_date)
      if (dateRange.end_date) params.append('end_date', dateRange.end_date)
      
      const res = await axios.get(`${url}?${params.toString()}`)
      setTransactions(res.data.transactions)
      setSummary(res.data.summary)
    } catch (error) {
      console.error("Error fetching data:", error)
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [dateRange])

  return (
    <div className="min-h-screen bg-surface p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        
        <header className="flex items-center space-x-3 mb-8">
          <div className="p-3 bg-primary-500/20 rounded-xl">
            <LayoutDashboard className="w-8 h-8 text-primary-500" />
          </div>
          <h1 className="text-3xl font-bold text-text-main">Finance Tracker</h1>
        </header>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-hover rounded-2xl p-6 border border-border flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-medium mb-1">Total Income</p>
              <p className="text-2xl font-bold text-green-400">₹{summary.total_income.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-green-400/10 rounded-full">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
          
          <div className="bg-surface-hover rounded-2xl p-6 border border-border flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-medium mb-1">Total Expenses</p>
              <p className="text-2xl font-bold text-red-400">₹{summary.total_expense.toFixed(2)}</p>
            </div>
            <div className="p-4 bg-red-400/10 rounded-full">
              <TrendingDown className="w-6 h-6 text-red-400" />
            </div>
          </div>

          <div className="bg-surface-hover rounded-2xl p-6 border border-border flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-medium mb-1">Net Savings</p>
              <p className={`text-2xl font-bold ${summary.net_savings >= 0 ? 'text-primary-500' : 'text-red-400'}`}>
                ₹{summary.net_savings.toFixed(2)}
              </p>
            </div>
            <div className="p-4 bg-primary-500/10 rounded-full">
              <Wallet className="w-6 h-6 text-primary-500" />
            </div>
          </div>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-surface-hover rounded-2xl p-6 border border-border">
              <h2 className="text-xl font-semibold mb-6">Add Transaction</h2>
              <TransactionForm refreshData={fetchTransactions} />
            </div>
          </div>

          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-surface-hover rounded-2xl p-6 border border-border">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Overview</h2>
                {/* Date Filter */}
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                  <div className="flex items-center space-x-2 sm:border-r border-border sm:pr-4">
                    <span className="text-sm text-text-muted">Month:</span>
                    <input 
                      type="month"
                      value={monthFilter}
                      onChange={handleMonthChange}
                      className="bg-surface border border-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-primary-500"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-text-muted">Or Range:</span>
                    <input 
                      type="date" 
                      value={dateRange.start_date}
                      onChange={(e) => { setMonthFilter(''); setDateRange({...dateRange, start_date: e.target.value}) }}
                      className="bg-surface border border-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-primary-500 w-32"
                    />
                    <input 
                      type="date" 
                      value={dateRange.end_date}
                      onChange={(e) => { setMonthFilter(''); setDateRange({...dateRange, end_date: e.target.value}) }}
                      className="bg-surface border border-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-primary-500 w-32"
                    />
                  </div>
                </div>
              </div>
              <TransactionChart transactions={transactions} />
            </div>

            <div className="bg-surface-hover rounded-2xl p-6 border border-border overflow-hidden">
              <h2 className="text-xl font-semibold mb-6">Recent Transactions</h2>
              <TransactionList transactions={transactions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
