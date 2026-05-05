import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Building, Calendar, DollarSign, UploadCloud, FileText, CheckCircle2 } from 'lucide-react';
import UtilityBillsTable from './UtilityBillsTable';
import DashboardCard from '../../ui/DashboardCard';

export default function AgreementDetail({ role }) {
  const { id } = useParams();

  // Mock agreement data fetch
  const agreement = {
    id: id,
    property: 'Modern Studio Downtown',
    user: 'John Doe',
    startDate: '2023-10-01',
    endDate: '2024-09-30',
    rentAmount: 1500,
    status: 'Active',
    fileUrl: null // No file initially
  };

  // State
  const [bills, setBills] = useState([
    { id: 'b1', period: 'October 2023', amount: 150.50, dueDate: '2023-11-05', status: 'Approved', description: 'Electric & Water', proofImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&q=80' },
    { id: 'b2', period: 'November 2023', amount: 145.00, dueDate: '2023-12-05', status: 'Submitted', description: 'Electric', proofImage: 'https://images.unsplash.com/photo-1621503676100-aa25b2909f19?w=400&q=80' },
    { id: 'b3', period: 'December 2023', amount: 160.00, dueDate: '2024-01-05', status: 'Pending', description: 'Electric & Heating', proofImage: null },
  ]);

  const [agreementFile, setAgreementFile] = useState(agreement.fileUrl);

  const handleAddBill = (newBill) => {
    setBills([...bills, newBill]);
    // Optionally trigger a toast here
  };

  const handleApproveBill = (billId) => {
    setBills(bills.map(b => b.id === billId ? { ...b, status: 'Approved' } : b));
  };

  const handleRejectBill = (billId) => {
    setBills(bills.map(b => b.id === billId ? { ...b, status: 'Rejected' } : b));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Header and Back navigation */}
      <div>
        <Link to="/dashboard/agreements" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Agreements
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              Agreement {agreement.id}
            </h2>
            <p className="text-slate-500 mt-1">Full details and associated utility bills.</p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-sm font-bold w-max shadow-sm">
            <CheckCircle2 className="w-4 h-4" />
            {agreement.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Agreement Overview Card */}
        <DashboardCard className="lg:col-span-2 shadow-sm border border-slate-200">
          <div className="p-2">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6 px-2">Agreement Overview</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-6 px-2 pb-2">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Property</p>
                  <p className="text-base font-bold text-slate-900 mt-0.5">{agreement.property}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Tenant / User</p>
                  <p className="text-base font-bold text-slate-900 mt-0.5">{agreement.user}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Duration</p>
                  <p className="text-base font-bold text-slate-900 mt-0.5 whitespace-nowrap">
                    {agreement.startDate} <span className="text-slate-400 font-normal mx-1">to</span> {agreement.endDate}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Rent Amount</p>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <p className="text-lg font-bold text-slate-900">${agreement.rentAmount.toLocaleString()}</p>
                    <span className="text-sm font-medium text-slate-500">/mo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Right Side: Agreement File Upload/Preview */}
        <DashboardCard className="lg:col-span-1 shadow-sm border border-slate-200 flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-4">Contract File</h3>
          
          <div className="flex-1 flex flex-col justify-center">
            {agreementFile ? (
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-500" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">agreement_signed.pdf</p>
                    <p className="text-xs text-slate-500">1.2 MB</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 text-sm font-bold text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                    Preview
                  </button>
                  {role === 'admin' && (
                    <button onClick={() => setAgreementFile(null)} className="flex-1 py-2 text-sm font-bold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                      Replace
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 hover:border-primary-500 transition-colors bg-slate-50 flex flex-col items-center justify-center text-center cursor-pointer group h-full py-12">
                <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 group-hover:bg-primary-50 transition-colors">
                  <UploadCloud className="w-6 h-6 text-slate-400 group-hover:text-primary-600" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">Upload Agreement</h4>
                <p className="text-xs text-slate-500">PDF or Images up to 10MB</p>
                {/* Simulated upload click */}
                <input 
                  type="file" 
                  className="hidden" 
                  id="file-upload" 
                  accept=".pdf,image/*"
                  onChange={() => setAgreementFile('uploaded')}
                />
                <label htmlFor="file-upload" className="absolute inset-0 cursor-pointer"></label>
              </div>
            )}
          </div>
        </DashboardCard>

      </div>

      {/* Utility Bills Table Component */}
      <UtilityBillsTable 
        role={role}
        bills={bills}
        onAddBill={handleAddBill}
        onApproveBill={handleApproveBill}
        onRejectBill={handleRejectBill}
      />

    </div>
  );
}
