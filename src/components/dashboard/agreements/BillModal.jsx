import { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, FileImage, Upload } from 'lucide-react';
import Input from '../../ui/Input';

export default function BillModal({ isOpen, onClose, bill, mode, onSubmit, onApprove, onReject }) {
  const [formData, setFormData] = useState({
    period: '',
    amount: '',
    dueDate: '',
    description: ''
  });

  useEffect(() => {
    if (isOpen) {
      if (mode === 'add') {
        setFormData({
          period: '',
          amount: '',
          dueDate: '',
          description: ''
        });
      }
    }
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'add') {
      onSubmit({
        id: `BILL-${Date.now()}`,
        period: formData.period,
        amount: parseFloat(formData.amount),
        dueDate: formData.dueDate,
        description: formData.description,
        status: 'Pending',
        proofImage: null
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-900">
            {mode === 'add' ? 'Add Utility Bill' : 'Bill Details'}
          </h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {mode === 'add' ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <Input 
              label="Month / Period"
              placeholder="e.g. November 2023"
              value={formData.period}
              onChange={e => setFormData({...formData, period: e.target.value})}
              required
            />
            <div className="relative">
              <Input 
                label="Amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={e => setFormData({...formData, amount: e.target.value})}
                required
                className="pl-8"
              />
              <span className="absolute left-3 top-[38px] text-slate-500 font-medium">$</span>
            </div>
            <Input 
              label="Due Date"
              type="date"
              value={formData.dueDate}
              onChange={e => setFormData({...formData, dueDate: e.target.value})}
              required
            />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Description (Optional)</label>
              <textarea
                className="w-full px-4 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none transition-colors"
                rows="2"
                placeholder="e.g. Electricity and Water combined"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-colors">
                Create Bill
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6">
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-500 text-sm">Period</span>
                <span className="font-medium text-slate-900">{bill?.period}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-500 text-sm">Amount</span>
                <span className="font-bold text-slate-900">${bill?.amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-500 text-sm">Due Date</span>
                <span className="font-medium text-slate-900">{bill?.dueDate}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-500 text-sm">Description</span>
                <span className="text-sm text-slate-700 text-right max-w-[200px]">{bill?.description || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-500 text-sm">Status</span>
                <span className="font-medium text-slate-900">{bill?.status}</span>
              </div>
            </div>

            {/* Proof Section */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Payment Proof</h4>
              {bill?.proofImage ? (
                <div className="space-y-3">
                  <div className="w-full h-32 rounded-lg overflow-hidden border border-slate-200">
                    <img src={bill.proofImage} alt="Payment Proof" className="w-full h-full object-cover" />
                  </div>
                  <a href={bill.proofImage} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-blue-600 hover:underline">
                    <FileImage className="w-4 h-4 mr-1.5" />
                    View Full Image
                  </a>
                </div>
              ) : (
                <div className="text-center py-6 text-slate-400">
                  <Upload className="w-6 h-6 mx-auto mb-2 opacity-50" />
                  <p className="text-sm font-medium">No proof uploaded yet</p>
                </div>
              )}
            </div>

            {/* Admin Actions */}
            {bill?.status === 'Submitted' && (
              <div className="flex gap-3">
                <button 
                  onClick={() => onReject(bill.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                >
                  <XCircle className="w-4 h-4" /> Reject
                </button>
                <button 
                  onClick={() => onApprove(bill.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-colors"
                >
                  <CheckCircle className="w-4 h-4" /> Approve
                </button>
              </div>
            )}
            {bill?.status !== 'Submitted' && (
              <button 
                onClick={onClose}
                className="w-full py-2.5 rounded-xl text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
