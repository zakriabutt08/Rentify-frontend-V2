import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Input from '../../ui/Input';

export default function AccountModal({ isOpen, onClose, onSubmit, accounts, parentAccountId }) {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'Asset',
    parentId: parentAccountId || ''
  });

  // Keep parent ID updated when externally triggered
  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({ 
        ...prev, 
        parentId: parentAccountId || prev.parentId,
        name: '',
        code: ''
      }));
    }
  }, [isOpen, parentAccountId]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: `ACC-${Date.now()}`,
      parentId: formData.parentId || null,
      balance: 0
    });
    onClose();
  };

  const accountTypes = ['Asset', 'Liability', 'Equity', 'Income', 'Expense'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-900">Add New Account</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input 
            label="Account Name"
            placeholder="e.g. Accounts Receivable"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            required
          />
          
          <Input 
            label="Account Code (Optional)"
            placeholder="e.g. 1200"
            value={formData.code}
            onChange={e => setFormData({...formData, code: e.target.value})}
          />

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
              Account Type
            </label>
            <select 
              className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
            >
              {accountTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
              Parent Account (Optional)
            </label>
            <select 
              className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
              value={formData.parentId}
              onChange={(e) => setFormData({...formData, parentId: e.target.value})}
            >
              <option value="">-- None (Root Account) --</option>
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id}>
                  {acc.code ? `${acc.code} - ` : ''}{acc.name} ({acc.type})
                </option>
              ))}
            </select>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 rounded-xl text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-colors"
            >
              Save Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
