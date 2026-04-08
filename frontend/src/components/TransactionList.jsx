import { format, parseISO } from 'date-fns'

export default function TransactionList({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted">
        <p>No transactions found for the selected period.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border text-text-muted text-sm uppercase tracking-wider">
            <th className="pb-3 font-medium">Date</th>
            <th className="pb-3 font-medium">Description</th>
            <th className="pb-3 font-medium text-right">Amount</th>
            <th className="pb-3 font-medium text-right">Category</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {transactions.map((tx) => (
            <tr key={tx.id} className="hover:bg-surface/50 transition-colors">
              <td className="py-4 text-text-muted">
                {format(parseISO(tx.date), 'MMM dd, yyyy')}
              </td>
              <td className="py-4 font-medium text-text-main">
                {tx.description}
              </td>
              <td className={`py-4 text-right font-semibold ${
                tx.category === 'Income' ? 'text-green-400' : 'text-red-400'
              }`}>
                {tx.category === 'Income' ? '+' : '-'}₹{parseFloat(tx.amount).toFixed(2)}
              </td>
              <td className="py-4 text-right">
                <span className={`inline-flex px-2 py-1 rounded-md text-xs font-medium ${
                  tx.category === 'Income' 
                    ? 'bg-green-500/10 text-green-400' 
                    : 'bg-red-500/10 text-red-400'
                }`}>
                  {tx.category}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
