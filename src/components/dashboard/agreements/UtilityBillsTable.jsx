import { useState } from 'react';
import { Eye, Plus, CheckCircle, Clock, XCircle, FileImage, CreditCard } from 'lucide-react';
import BillModal from './BillModal';
import DashboardCard from '../../ui/DashboardCard';

export default function UtilityBillsTable({ role, bills, onAddBill, onApproveBill, onRejectBill, onUploadReceipt }) {
  const [modalMode, setModalMode] = useState(null); // 'add' or 'view'
  const [selectedBill, setSelectedBill] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenAdd = () => {
    setModalMode('add');
    setSelectedBill(null);
    setIsModalOpen(true);
  };

  const handleOpenView = (bill) => {
    setModalMode('view');
    setSelectedBill(bill);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedBill(null);
      setModalMode(null);
    }, 200); // Wait for animation
  };

  const handleSubmitAdd = (newBill) => {
    onAddBill(newBill);
    handleCloseModal();
  };

  const handleApprove = (id) => {
    onApproveBill(id);
    handleCloseModal();
  };

  const handleReject = (id) => {
    onRejectBill(id);
    handleCloseModal();
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold w-max"><CheckCircle className="w-3.5 h-3.5" /> Approved</span>;
      case 'Submitted':
        return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold w-max"><FileImage className="w-3.5 h-3.5" /> Submitted</span>;
      case 'Rejected':
        return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold w-max"><XCircle className="w-3.5 h-3.5" /> Rejected</span>;
      case 'Pending':
      default:
        return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold w-max"><Clock className="w-3.5 h-3.5" /> Pending</span>;
    }
  };

  return (
    <>
      <DashboardCard className="!p-0 border-0 shadow-lg mt-8" title="Utility Bills">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white">
          <p className="text-sm text-slate-500 font-medium">Manage and verify monthly utility payments.</p>
          {role === 'admin' && (
            <button 
              onClick={handleOpenAdd}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Add Bill
            </button>
          )}
        </div>

        {/* Table */}
        {bills.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Period</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Due Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {bills.sort((a,b) => new Date(b.dueDate) - new Date(a.dueDate)).map((bill) => (
                  <tr key={bill.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900">{bill.period}</td>
                    <td className="px-6 py-4 font-mono font-bold">${bill.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td className="px-6 py-4 text-slate-500">{bill.dueDate}</td>
                    <td className="px-6 py-4">
                      {getStatusBadge(bill.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleOpenView(bill)}
                        className="px-3 py-1.5 text-sm font-medium text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors inline-flex items-center gap-1.5"
                      >
                        <Eye className="w-4 h-4" /> View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <CreditCard className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No utility bills</h3>
            <p className="text-slate-500 max-w-sm mb-6">
              There are no bills associated with this agreement yet.
            </p>
            {role === 'admin' && (
              <button 
                onClick={handleOpenAdd}
                className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 shadow-sm transition-colors"
              >
                <Plus className="w-4 h-4 text-slate-400" />
                Add First Bill
              </button>
            )}
          </div>
        )}
      </DashboardCard>

      <BillModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        mode={modalMode}
        bill={selectedBill}
        onSubmit={handleSubmitAdd}
        onApprove={handleApprove}
        onReject={handleReject}
        onUploadReceipt={onUploadReceipt}
        role={role}
      />
    </>
  );
}
