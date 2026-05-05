import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, CheckCircle2, ArrowLeft } from 'lucide-react';
import Input from '../../ui/Input';
import DashboardCard from '../../ui/DashboardCard';

export default function AgreementForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    property: '',
    user: '',
    type: 'Rent',
    startDate: '',
    endDate: '',
    amount: '',
    securityDeposit: '',
    notes: ''
  });
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard/agreements');
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header Area */}
      <div>
        <button 
          onClick={() => navigate('/dashboard/agreements')} 
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Agreements
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Create New Agreement</h2>
            <p className="text-slate-500 mt-1">Bind a user to a property with a formal contract.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <DashboardCard className="!p-0 border-0 shadow-sm overflow-hidden">
          
          <div className="p-6 sm:p-8 space-y-8">
            
            {/* 2-Column Grid for main fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                  Property <span className="text-red-500">*</span>
                </label>
                <select 
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                  value={formData.property}
                  onChange={(e) => setFormData({...formData, property: e.target.value})}
                  required
                >
                  <option value="" disabled>Select a property...</option>
                  <option value="p1">Modern Studio Downtown</option>
                  <option value="p2">Luxury House Suburbs</option>
                  <option value="p3">Commercial Office</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                  Tenant / Buyer <span className="text-red-500">*</span>
                </label>
                <select 
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                  value={formData.user}
                  onChange={(e) => setFormData({...formData, user: e.target.value})}
                  required
                >
                  <option value="" disabled>Select a user...</option>
                  <option value="u1">John Doe (john@example.com)</option>
                  <option value="u2">Sarah Smith (sarah@example.com)</option>
                  <option value="u3">TechCorp Inc. (admin@techcorp.com)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                  Agreement Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3 h-11">
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, type: 'Rent', endDate: ''})}
                    className={`rounded-lg font-medium transition-colors ${formData.type === 'Rent' ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                  >
                    Rent / Lease
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, type: 'Buy', endDate: ''})}
                    className={`rounded-lg font-medium transition-colors ${formData.type === 'Buy' ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                  >
                    Purchase
                  </button>
                </div>
              </div>

              <div>
                <Input 
                  label="Start Date"
                  type="date"
                  value={formData.startDate}
                  onChange={e => setFormData({...formData, startDate: e.target.value})}
                  required
                />
              </div>

              {/* End Date only if Rent */}
              {formData.type === 'Rent' && (
                <div>
                  <Input 
                    label="End Date"
                    type="date"
                    value={formData.endDate}
                    onChange={e => setFormData({...formData, endDate: e.target.value})}
                    required
                  />
                </div>
              )}

              <div className="relative">
                <Input 
                  label={`Amount / Price ${formData.type === 'Rent' ? '(per month)' : ''}`}
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={formData.amount}
                  onChange={e => setFormData({...formData, amount: e.target.value})}
                  required
                  className="pl-8"
                />
                <span className="absolute left-3 top-[38px] text-slate-500 font-medium">$</span>
              </div>

              <div className="relative">
                <Input 
                  label="Security Deposit (Optional)"
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={formData.securityDeposit}
                  onChange={e => setFormData({...formData, securityDeposit: e.target.value})}
                  className="pl-8"
                />
                <span className="absolute left-3 top-[38px] text-slate-500 font-medium">$</span>
              </div>
            </div>

            {/* Notes Section */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                Terms & Notes (Optional)
              </label>
              <textarea 
                rows="3" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all resize-none"
                placeholder="Any special conditions or remarks regarding this contract..."
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              ></textarea>
            </div>

            {/* Document Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                Agreement Document <span className="text-red-500">*</span>
              </label>
              {file ? (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-500" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{file.name || 'document_signed.pdf'}</p>
                    <p className="text-xs text-slate-500">Document Uploaded Successfully</p>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setFile(null)} 
                    className="px-3 py-1.5 text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 hover:border-primary-500 transition-colors bg-slate-50 flex flex-col items-center justify-center text-center cursor-pointer group py-8 relative">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 group-hover:bg-primary-50 transition-colors">
                    <UploadCloud className="w-6 h-6 text-slate-400 group-hover:text-primary-600" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Upload Scanned Document</h4>
                  <p className="text-xs text-slate-500">PDF, JPG, or PNG up to 10MB</p>
                  <input 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept=".pdf,image/*"
                    onChange={(e) => setFile(e.target.files[0] || 'uploaded')}
                    required
                  />
                </div>
              )}
            </div>

          </div>

          {/* Action Footer */}
          <div className="px-6 sm:px-8 py-5 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-4">
            <button 
              type="button"
              onClick={() => navigate('/dashboard/agreements')}
              className="px-6 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isSubmitting || !file}
              className="px-8 py-2.5 rounded-xl font-bold text-white bg-primary-600 hover:bg-primary-700 shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[180px]"
            >
              {isSubmitting ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Create Agreement
                </>
              )}
            </button>
          </div>
        </DashboardCard>
      </form>
    </div>
  );
}
