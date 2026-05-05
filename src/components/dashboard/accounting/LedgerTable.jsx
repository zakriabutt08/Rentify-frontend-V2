export default function LedgerTable({ account, entries }) {
  if (!account) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12 text-center text-slate-500 bg-white rounded-2xl border border-slate-200 shadow-sm">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <p className="text-lg font-medium text-slate-600">No account selected</p>
        <p className="text-sm mt-1 max-w-sm">Select an account from the tree to view its ledger entries and balance.</p>
      </div>
    );
  }

  // Calculate running balance based on account type
  const isCreditNormal = ['liability', 'equity', 'income'].includes(account.type.toLowerCase());
  
  let runningBalance = 0;
  const ledgerRows = [...entries]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(entry => {
      if (isCreditNormal) {
        runningBalance += ((entry.credit || 0) - (entry.debit || 0));
      } else {
        runningBalance += ((entry.debit || 0) - (entry.credit || 0));
      }
      return { ...entry, balance: runningBalance };
    });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            {account.code && <span className="text-slate-400 font-medium text-sm">{account.code}</span>}
            {account.name}
          </h3>
          <p className="text-sm text-slate-500 capitalize">{account.type} Account</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-500">Current Balance</p>
          <p className={`text-2xl font-bold ${runningBalance >= 0 ? 'text-slate-900' : 'text-red-600'}`}>
            ${Math.abs(runningBalance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        {ledgerRows.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-500">
            <p className="text-slate-600 font-medium text-sm">No ledger entries</p>
            <p className="text-xs mt-1">Add an entry to see transactions here.</p>
          </div>
        ) : (
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-600 font-medium sticky top-0 shadow-[0_1px_0_theme(colors.slate.200)] z-10">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3 min-w-[200px]">Description</th>
                <th className="px-6 py-3 text-right">Debit</th>
                <th className="px-6 py-3 text-right">Credit</th>
                <th className="px-6 py-3 text-right">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {ledgerRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-3.5 text-slate-500">{row.date}</td>
                  <td className="px-6 py-3.5 font-medium whitespace-normal min-w-[200px] max-w-sm">
                    {row.description}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono">
                    {row.debit ? `$${row.debit.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '-'}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono">
                    {row.credit ? `$${row.credit.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '-'}
                  </td>
                  <td className={`px-6 py-3.5 text-right font-mono font-bold ${row.balance < 0 ? 'text-red-500' : ''}`}>
                    ${Math.abs(row.balance).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
