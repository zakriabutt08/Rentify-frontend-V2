import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Input from '../../ui/Input';

export default function EntryModal({ isOpen, onClose, onSubmit, account }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    debit: '',
    credit: ''
  });

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        description: '',
        debit: '',
        credit: ''
      }));
    }
  }, [isOpen]);

  if (!isOpen || !account) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate amounts
    const debit = parseFloat(formData.debit) || 0;
    const credit = parseFloat(formData.credit) || 0;
    
    if (debit === 0 && credit === 0) {
      alert("Please enter a debit or credit amount.");
      return;
    }

    if (debit > 0 && credit > 0) {
      alert("An entry line should be either debit or credit, not both.");
      return;
    }

    onSubmit({
      id: `ENT-${Date.now()}`,
      accountId: account.id,
      date: formData.date,
      description: formData.description,
      debit: debit > 0 ? debit : null,
      credit: credit > 0 ? credit : null,
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50/50">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Add Entry</h2>
            <p className="text-xs text-slate-500 mt-0.5">To: {account.name}</p>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input 
            label="Date"
            type="date"
            value={formData.date}
            onChange={e => setFormData({...formData, date: e.target.value})}
            required
          />
          
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
            <textarea
              className="w-full px-4 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none transition-colors"
              rows="3"
              placeholder="e.g. Received payment for rent..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <Input 
                label="Debit"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={formData.debit}
                onChange={e => setFormData({...formData, debit: e.target.value, credit: ''})} // Clear credit if typing debit
                className="pl-8 text-right font-mono"
              />
              <span className="absolute left-3 top-[38px] text-slate-500 font-medium">$</span>
            </div>
            
            <div className="relative">
              <Input 
                label="Credit"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={formData.credit}
                onChange={e => setFormData({...formData, credit: e.target.value, debit: ''})} // Clear debit if typing credit
                className="pl-8 text-right font-mono"
              />
              <span className="absolute left-3 top-[38px] text-slate-500 font-medium">$</span>
            </div>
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
              Post Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
