import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FileText, Download, Eye, Clock, CheckCircle, XCircle, Plus, X, Loader2, AlertCircle } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';
import { agreementService } from '../../api/agreementService';

export default function Agreements({ role }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const userIdFilter = searchParams.get('user_id');
  const userNameFilter = searchParams.get('name');

  const [agreements, setAgreements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAgreements();
  }, [userIdFilter]);

  const fetchAgreements = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {
        page_size: 1000 // Get all agreements for the dashboard listing
      };
      
      if (role === 'admin' && userIdFilter) {
        params.user_id = userIdFilter;
      }
      
      const data = await agreementService.getAgreements(params);
      setAgreements(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch agreements:", err);
      setError("Failed to load agreements. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilter = () => {
    setSearchParams({});
  };

  const getStatusBadge = (status) => {
    const formattedStatus = status ? status.toLowerCase() : '';
    switch (formattedStatus) {
      case 'active':
        return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold w-max"><CheckCircle className="w-3.5 h-3.5" /> Active</span>;
      case 'completed':
        return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold w-max"><CheckCircle className="w-3.5 h-3.5" /> Completed</span>;
      case 'pending':
        return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold w-max"><Clock className="w-3.5 h-3.5" /> Pending Signature</span>;
      case 'cancelled':
      default:
        return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold w-max"><XCircle className="w-3.5 h-3.5" /> Canceled</span>;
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
            to="/admin-dashboard/agreements/new" 
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Add New Agreement
          </Link>
        )}
      </div>

      {/* Filter Warning/Banner */}
      {role === 'admin' && userIdFilter && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center justify-between gap-3 text-blue-800 animate-fade-in">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <p className="text-sm font-medium">
              Showing agreements for user: <strong className="text-blue-950 font-bold">{userNameFilter || 'User'}</strong>
            </p>
          </div>
          <button
            onClick={handleClearFilter}
            className="flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-950 bg-blue-100 hover:bg-blue-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            Clear Filter
          </button>
        </div>
      )}

      {/* Status Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-red-700 animate-fade-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Table Cards */}
      <DashboardCard className="!p-0 border-0 shadow-lg">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary-600 mb-3" />
            <p className="text-sm text-slate-500">Loading agreements...</p>
          </div>
        ) : agreements.length > 0 ? (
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
                {agreements.map((agreement) => {
                  const isRent = agreement.property?.rent_or_buy === 'rent';
                  const propTitle = agreement.property?.title || 'Unknown Property';
                  const propType = isRent ? 'Rent' : 'Buy';
                  const amount = isRent ? agreement.rent_amount : agreement.purchase_amount;
                  const tenantName = agreement.user_details?.name || agreement.customer?.user?.name || 'No Name';
                  const startDate = isRent ? agreement.rent_start_date : agreement.purchase_date;
                  const endDate = isRent ? agreement.rent_end_date : 'N/A';

                  return (
                    <tr key={agreement.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900">AGR-{agreement.id}</td>
                      <td className="px-6 py-4 font-medium">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          {propTitle}
                        </div>
                      </td>
                      {role === 'admin' && <td className="px-6 py-4 text-slate-600">{tenantName}</td>}
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-bold rounded-md ${
                          isRent ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                        }`}>
                          {propType}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold">
                        ${amount ? parseFloat(amount).toLocaleString() : '0'}
                        {isRent && <span className="text-xs text-slate-500 font-normal">/mo</span>}
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {startDate || 'N/A'} <br/><span className="text-xs">{endDate ? `to ${endDate}` : ''}</span>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(agreement.status)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Link 
                            to={`${role === 'admin' ? '/admin-dashboard' : '/user-dashboard'}/agreements/${agreement.id}`} 
                            className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" 
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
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
              {userIdFilter 
                ? "No agreements could be found for this specific user."
                : "You don't have any active agreements or contracts in the system right now."}
            </p>
          </div>
        )}
      </DashboardCard>
    </div>
  );
}
