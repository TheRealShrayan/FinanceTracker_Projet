import { useState } from 'react'
import axios from 'axios'
import { PlusCircle } from 'lucide-react'

const API_URL = `http://${window.location.hostname}:8000/api/transactions/`

export default function TransactionForm({ refreshData }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: 'Expense',
    description: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await axios.post(API_URL, formData)
      setFormData({...formData, amount: '', description: ''})
      refreshData()
    } catch (error) {
      console.error("Error adding transaction:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-text-muted mb-1">Date</label>
        <input 
          type="date" 
          value={formData.date}
          required
          onChange={e => setFormData({...formData, date: e.target.value})}
          className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 outline-none focus:border-primary-500 transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-muted mb-1">Amount (₹)</label>
        <input 
          type="number" 
          step="0.01"
          placeholder="0.00"
          value={formData.amount}
          required
          onChange={e => setFormData({...formData, amount: e.target.value})}
          className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 outline-none focus:border-primary-500 transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-muted mb-1">Category</label>
        <div className="grid grid-cols-2 gap-2">
          {['Expense', 'Income'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFormData({...formData, category: cat})}
              className={`py-2 rounded-xl border transition-all ${
                formData.category === cat 
                  ? cat === 'Income' 
                    ? 'bg-green-500/10 border-green-500 text-green-400' 
                    : 'bg-red-500/10 border-red-500 text-red-500'
                  : 'bg-surface border-border text-text-muted hover:border-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-muted mb-1">Description</label>
        <textarea 
          placeholder="What was this for?"
          value={formData.description}
          required
          rows="2"
          onChange={e => setFormData({...formData, description: e.target.value})}
          className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 outline-none focus:border-primary-500 transition-colors resize-none"
        />
      </div>

      <button 
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary-500 hover:bg-primary-600 text-white font-medium py-3 rounded-xl flex justify-center items-center gap-2 transition-colors disabled:opacity-50"
      >
        <PlusCircle className="w-5 h-5" />
        {isSubmitting ? 'Adding...' : 'Add Transaction'}
      </button>
    </form>
  )
}
