import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Building, Calendar, DollarSign, UploadCloud, FileText, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import UtilityBillsTable from './UtilityBillsTable';
import DashboardCard from '../../ui/DashboardCard';
import { agreementService } from '../../../api/agreementService';
import { getImageUrl } from '../../../utils/imageUrl';

export default function AgreementDetail({ role }) {
  const { id } = useParams();
  const [agreement, setAgreement] = useState(null);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadAgreementData();
  }, [id]);

  const loadAgreementData = async () => {
    try {
      setLoading(true);
      setError(null);
      const agrData = await agreementService.getAgreement(id);
      setAgreement(agrData);
      
      const billsData = await agreementService.getUtilityBills({ agreement: id, page_size: 1000 });
      const mappedBills = (billsData?.results || billsData || []).map(b => ({
        id: b.id,
        period: `${b.bill_type.toUpperCase()} - ${b.bill_date}`,
        amount: parseFloat(b.bill_amount),
        dueDate: b.due_date,
        status: b.paid_date ? 'Approved' : (b.payment_receipt ? 'Submitted' : 'Pending'),
        description: `${b.bill_type.toUpperCase()} Bill`,
        proofImage: b.payment_receipt ? getImageUrl(b.payment_receipt) : null,
        billType: b.bill_type,
        billDate: b.bill_date
      }));
      setBills(mappedBills);
    } catch (err) {
      console.error("Failed to load agreement detail:", err);
      setError("Failed to load agreement details.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddBill = async (formData) => {
    try {
      setActionLoading(true);
      setError(null);
      
      const postData = new FormData();
      postData.append('agreement', id);
      postData.append('bill_type', formData.billType);
      postData.append('bill_amount', formData.amount);
      postData.append('bill_date', formData.billDate);
      postData.append('due_date', formData.dueDate);
      
      await agreementService.createUtilityBill(postData);
      await loadAgreementData();
    } catch (err) {
      console.error("Failed to add utility bill:", err);
      setError("Failed to add utility bill. Please check parameters.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleApproveBill = async (billId) => {
    try {
      setActionLoading(true);
      setError(null);
      
      const targetBill = bills.find(b => b.id === billId);
      if (!targetBill) return;

      const postData = new FormData();
      postData.append('paid_amount', targetBill.amount);

      await agreementService.updateUtilityBill(billId, postData);
      await loadAgreementData();
    } catch (err) {
      console.error("Failed to approve bill:", err);
      setError("Failed to approve utility bill.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleRejectBill = async (billId) => {
    try {
      setActionLoading(true);
      setError(null);
      
      const postData = new FormData();
      // Clearing the payment_receipt reverses/resets the status back to Pending
      postData.append('payment_receipt', '');
      
      await agreementService.updateUtilityBill(billId, postData);
      await loadAgreementData();
    } catch (err) {
      console.error("Failed to reject bill:", err);
      setError("Failed to reject utility bill.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUploadReceipt = async (billId, file) => {
    try {
      setActionLoading(true);
      setError(null);
      
      const postData = new FormData();
      postData.append('payment_receipt', file);

      await agreementService.updateUtilityBill(billId, postData);
      await loadAgreementData();
    } catch (err) {
      console.error("Failed to upload payment receipt:", err);
      setError("Failed to upload payment receipt image.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleUploadAgreementFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    try {
      setActionLoading(true);
      setError(null);
      
      const postData = new FormData();
      postData.append('image', file);

      await agreementService.patchAgreement(id, postData);
      await loadAgreementData();
    } catch (err) {
      console.error("Failed to upload agreement file:", err);
      setError("Failed to upload agreement contract file.");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600 mb-3" />
        <p className="text-sm text-slate-500">Loading agreement details...</p>
      </div>
    );
  }

  if (!agreement) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto mt-10">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 mx-auto">
          <FileText className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">Agreement Not Found</h3>
        <p className="text-slate-500 text-sm mb-6">The requested agreement does not exist or you do not have permission to view it.</p>
        <Link to={`${role === 'admin' ? '/admin-dashboard' : '/user-dashboard'}/agreements`} className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-sm font-semibold transition-colors">
          Back to Agreements
        </Link>
      </div>
    );
  }

  const isRent = agreement.property?.rent_or_buy === 'rent';
  const rentAmount = parseFloat(agreement.rent_amount || 0);
  const purchaseAmount = parseFloat(agreement.purchase_amount || 0);
  const displayStatus = agreement.status ? (agreement.status.charAt(0).toUpperCase() + agreement.status.slice(1)) : 'Pending';
  
  const propTitle = agreement.property?.title || 'Unknown Property';
  const tenantName = agreement.user_details?.name || agreement.customer?.user?.name || 'No Name';
  const startDate = isRent ? agreement.rent_start_date : agreement.purchase_date;
  const endDate = isRent ? agreement.rent_end_date : 'N/A';
  const agreementFileUrl = agreement.image ? getImageUrl(agreement.image) : null;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Header and Back navigation */}
      <div>
        <Link 
          to={`${role === 'admin' ? '/admin-dashboard' : '/user-dashboard'}/agreements`} 
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Agreements
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              Agreement #{agreement.id}
            </h2>
            <p className="text-slate-500 mt-1">Full details and associated utility bills.</p>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold w-max shadow-sm ${
            agreement.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
          }`}>
            <CheckCircle2 className="w-4 h-4" />
            {displayStatus}
          </span>
        </div>
      </div>

      {/* Action Status Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-red-700 animate-fade-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {actionLoading && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-2.5 text-blue-700 animate-pulse">
          <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" />
          <p className="text-sm font-medium">Updating data on server...</p>
        </div>
      )}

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
                  <p className="text-base font-bold text-slate-900 mt-0.5">{propTitle}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Tenant / User</p>
                  <p className="text-base font-bold text-slate-900 mt-0.5">{tenantName}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Duration</p>
                  <p className="text-base font-bold text-slate-900 mt-0.5 whitespace-nowrap">
                    {startDate || 'N/A'} <span className="text-slate-400 font-normal mx-1">to</span> {endDate}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">{isRent ? 'Rent Amount' : 'Purchase Amount'}</p>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <p className="text-lg font-bold text-slate-900">${isRent ? rentAmount.toLocaleString() : purchaseAmount.toLocaleString()}</p>
                    {isRent && <span className="text-sm font-medium text-slate-500">/mo</span>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Right Side: Agreement File Upload/Preview */}
        <DashboardCard className="lg:col-span-1 shadow-sm border border-slate-200 flex flex-col justify-between">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-4">Contract File</h3>
          
          <div className="flex-1 flex flex-col justify-center min-h-[160px]">
            {agreementFileUrl ? (
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">agreement_document.pdf</p>
                    <p className="text-xs text-slate-500">Signed Contract</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a 
                    href={agreementFileUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex-1 py-2 text-center text-sm font-bold text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                  >
                    View / Download
                  </a>
                  {role === 'admin' && (
                    <label className="flex-1 py-2 text-center text-sm font-bold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer">
                      Replace
                      <input 
                        type="file" 
                        className="hidden" 
                        accept=".pdf,image/*"
                        onChange={handleUploadAgreementFile}
                      />
                    </label>
                  )}
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 hover:border-primary-500 transition-colors bg-slate-50 flex flex-col items-center justify-center text-center cursor-pointer group h-full py-10 relative">
                <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 group-hover:bg-primary-50 transition-colors">
                  <UploadCloud className="w-6 h-6 text-slate-400 group-hover:text-primary-600" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">Upload Agreement</h4>
                <p className="text-xs text-slate-500">PDF or Images up to 10MB</p>
                <input 
                  type="file" 
                  className="hidden" 
                  id="file-upload" 
                  accept=".pdf,image/*"
                  onChange={handleUploadAgreementFile}
                  disabled={role !== 'admin'}
                />
                {role === 'admin' && <label htmlFor="file-upload" className="absolute inset-0 cursor-pointer"></label>}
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
        onUploadReceipt={handleUploadReceipt}
      />

    </div>
  );
}
