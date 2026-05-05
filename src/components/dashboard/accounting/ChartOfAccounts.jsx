import { useState } from 'react';
import { Plus, Wallet, FileText, ArrowUpRight, ArrowDownRight, Layers } from 'lucide-react';
import AccountTree from './AccountTree';
import LedgerTable from './LedgerTable';
import AccountModal from './AccountModal';
import EntryModal from './EntryModal';
import DashboardCard from '../../ui/DashboardCard';

export default function ChartOfAccounts() {
  // Initial Mock Accounts
  const [accounts, setAccounts] = useState([
    { id: '1', name: 'Assets', type: 'Asset', code: '1000', parentId: null, balance: 154200 },
    { id: '2', name: 'Cash and Equivalents', type: 'Asset', code: '1100', parentId: '1', balance: 45000 },
    { id: '3', name: 'Operating Bank Account', type: 'Asset', code: '1110', parentId: '2', balance: 32000 },
    { id: '4', name: 'Petty Cash', type: 'Asset', code: '1120', parentId: '2', balance: 13000 },
    { id: '5', name: 'Property & Equipment', type: 'Asset', code: '1500', parentId: '1', balance: 109200 },
    { id: '6', name: 'Liabilities', type: 'Liability', code: '2000', parentId: null, balance: 24000 },
    { id: '7', name: 'Accounts Payable', type: 'Liability', code: '2100', parentId: '6', balance: 15000 },
    { id: '8', name: 'Loans Payable', type: 'Liability', code: '2500', parentId: '6', balance: 9000 },
    { id: '9', name: 'Equity', type: 'Equity', code: '3000', parentId: null, balance: 130200 },
    { id: '10', name: 'Owner\'s Equity', type: 'Equity', code: '3100', parentId: '9', balance: 100000 },
    { id: '11', name: 'Retained Earnings', type: 'Equity', code: '3200', parentId: '9', balance: 30200 },
    { id: '12', name: 'Income', type: 'Income', code: '4000', parentId: null, balance: 45000 },
    { id: '13', name: 'Rental Income', type: 'Income', code: '4100', parentId: '12', balance: 45000 },
    { id: '14', name: 'Expenses', type: 'Expense', code: '5000', parentId: null, balance: 12000 },
    { id: '15', name: 'Maintenance', type: 'Expense', code: '5100', parentId: '14', balance: 4500 },
    { id: '16', name: 'Utilities', type: 'Expense', code: '5200', parentId: '14', balance: 3500 },
    { id: '17', name: 'Property Management', type: 'Expense', code: '5300', parentId: '14', balance: 4000 },
  ]);

  // Initial Mock Ledger Entries (Linked to Operating Bank Account '3')
  const [entries, setEntries] = useState([
    { id: 'e1', accountId: '3', date: '2023-11-01', description: 'Opening Balance', debit: 15000, credit: null },
    { id: 'e2', accountId: '3', date: '2023-11-03', description: 'Rent collection - Apt 101', debit: 2500, credit: null },
    { id: 'e3', accountId: '3', date: '2023-11-05', description: 'Plumbing repair - Maintenance', debit: null, credit: 450 },
    { id: 'e4', accountId: '3', date: '2023-11-10', description: 'Electric Bill', debit: null, credit: 350 },
    { id: 'e5', accountId: '3', date: '2023-11-15', description: 'Rent collection - Apt 204', debit: 3000, credit: null },
    { id: 'e6', accountId: '3', date: '2023-11-18', description: 'Roof repair deposit', debit: null, credit: 1500 },
    { id: 'e7', accountId: '3', date: '2023-11-20', description: 'Rent collection - Apt 305', debit: 1800, credit: null },
    { id: 'e8', accountId: '3', date: '2023-11-25', description: 'Internet provider', debit: null, credit: 120 },
    { id: 'e9', accountId: '3', date: '2023-11-28', description: 'Rent collection - Apt 402', debit: 2200, credit: null },
    { id: 'e10', accountId: '3', date: '2023-11-30', description: 'Landscaping service', debit: null, credit: 600 },
  ]);

  const [selectedAccountId, setSelectedAccountId] = useState(null);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);

  const selectedAccount = accounts.find(a => a.id === selectedAccountId);
  const selectedEntries = entries.filter(e => e.accountId === selectedAccountId);

  const handleAddAccount = (newAccount) => {
    setAccounts([...accounts, newAccount]);
    // Optional: Auto-select new account
    setSelectedAccountId(newAccount.id);
  };

  const handleAddEntry = (newEntry) => {
    setEntries([...entries, newEntry]);
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col space-y-6 overflow-hidden">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-6 h-6 text-primary-600" />
            Chart of Accounts
          </h2>
          <p className="text-slate-500 mt-1">Manage financial accounts and view ledger activity.</p>
        </div>
        
        <div className="flex items-center gap-3">
          {selectedAccount && (
            <button 
              onClick={() => setIsEntryModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg font-medium hover:bg-emerald-100 transition-colors border border-emerald-200"
            >
              <Plus className="w-4 h-4" />
              Add Entry
            </button>
          )}
          <button 
            onClick={() => setIsAccountModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add Account
          </button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 flex flex-col md:flex-row gap-6 min-h-0">
        
        {/* Left Side: Account Tree */}
        <DashboardCard className="w-full md:w-80 lg:w-96 flex flex-col !p-0 shadow-sm flex-shrink-0">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Accounts</h3>
            <span className="text-xs font-semibold px-2 py-1 bg-slate-200 text-slate-600 rounded-full">
              {accounts.length}
            </span>
          </div>

          {/* Scrollable Tree Area */}
          <div className="flex-1 overflow-y-auto p-4 hide-scrollbar">
            <AccountTree 
              accounts={accounts} 
              selectedAccountId={selectedAccountId} 
              onSelect={setSelectedAccountId}
            />
          </div>
        </DashboardCard>

        {/* Right Side: Ledger Table */}
        <div className="flex-1 min-w-0 flex flex-col relative h-full">
          <LedgerTable 
            account={selectedAccount} 
            entries={selectedEntries} 
          />
        </div>
        
      </div>

      {/* Modals */}
      <AccountModal 
        isOpen={isAccountModalOpen} 
        onClose={() => setIsAccountModalOpen(false)} 
        onSubmit={handleAddAccount}
        accounts={accounts}
        parentAccountId={selectedAccountId}
      />
      
      <EntryModal 
        isOpen={isEntryModalOpen} 
        onClose={() => setIsEntryModalOpen(false)} 
        onSubmit={handleAddEntry}
        account={selectedAccount}
      />
      
    </div>
  );
}
