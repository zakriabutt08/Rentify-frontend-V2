import { Link } from 'react-router-dom';
import { FileText, Download, Eye, Clock, CheckCircle, XCircle, Plus } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';

export default function Agreements({ role }) {
  // Mock agreements data
  const mockAgreements = [
    { 
      id: "AGR-1092", 
      property: "Modern Studio Downtown", 
      type: "Rent", 
      user: "John Doe", 
      amount: 1500, 
      status: "Active", 
      startDate: "2023-10-01", 
      endDate: "2024-09-30" 
    },
    { 
      id: "AGR-1093", 
      property: "Luxury House Suburbs", 
      type: "Buy", 
      user: "Sarah Smith", 
      amount: 850000, 
      status: "Completed", 
      startDate: "2023-11-15", 
      endDate: "2023-12-15" 
    },
    { 
      id: "AGR-1094", 
      property: "Commercial Office", 
      type: "Rent", 
      user: "TechCorp Inc.", 
      amount: 5000, 
      status: "Pending", 
      startDate: "2024-01-01", 
      endDate: "2026-12-31" 
    },
  ];

  // If user, filter out others (Mocking)
  const agreements = role === 'admin' ? mockAgreements : mockAgreements.filter(a => a.user === 'John Doe');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold"><CheckCircle className="w-3.5 h-3.5" /> Active</span>;
      case 'Completed':
        return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold"><CheckCircle className="w-3.5 h-3.5" /> Completed</span>;
      case 'Pending':
        return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold"><Clock className="w-3.5 h-3.5" /> Pending Signature</span>;
      default:
        return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold"><XCircle className="w-3.5 h-3.5" /> Canceled</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {role === 'admin' ? 'All Agreements' : 'My Agreements'}
          </h2>
          <p className="text-slate-500 mt-1">
            {role === 'admin' ? 'Manage system contracts and rental agreements.' : 'View your active contracts and payment history.'}
          </p>
        </div>
        
        {role === 'admin' && (
          <Link 
            to="/dashboard/agreements/new" 
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Add New Agreement
          </Link>
        )}
      </div>

      <DashboardCard className="!p-0 border-0 shadow-lg">
        {agreements.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Agreement ID</th>
                  <th className="px-6 py-4">Property</th>
                  {role === 'admin' && <th className="px-6 py-4">User</th>}
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {agreements.map((agreement) => (
                  <tr key={agreement.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900">{agreement.id}</td>
                    <td className="px-6 py-4 font-medium">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        {agreement.property}
                      </div>
                    </td>
                    {role === 'admin' && <td className="px-6 py-4 text-slate-600">{agreement.user}</td>}
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-md">
                        {agreement.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold">
                      ${agreement.amount.toLocaleString()}
                      {agreement.type === 'Rent' && <span className="text-xs text-slate-500 font-normal">/mo</span>}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {agreement.startDate} <br/><span className="text-xs">to {agreement.endDate}</span>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(agreement.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link to={`/dashboard/agreements/${agreement.id}`} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="View Document">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Download PDF">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No agreements found</h3>
            <p className="text-slate-500 max-w-sm">
              You don't have any active agreements or contracts in the system right now.
            </p>
          </div>
        )}
      </DashboardCard>
    </div>
  );
}
