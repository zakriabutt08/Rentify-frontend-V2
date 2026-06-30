import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, CheckCircle2, ArrowLeft, Loader2, AlertCircle, ChevronDown, Search } from 'lucide-react';
import Input from '../../ui/Input';
import DashboardCard from '../../ui/DashboardCard';
import { getProperties } from '../../../api/propertyService';
import { getCustomers } from '../../../api/customerService';
import { agreementService } from '../../../api/agreementService';

export default function AgreementForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [properties, setProperties] = useState([]);
  const [customers, setCustomers] = useState([]);

  // Custom Dropdowns State
  const [propertySearch, setPropertySearch] = useState('');
  const [isPropertyDropdownOpen, setIsPropertyDropdownOpen] = useState(false);
  const [customerSearch, setCustomerSearch] = useState('');
  const [isCustomerDropdownOpen, setIsCustomerDropdownOpen] = useState(false);

  // Preserve selections separately so they display correctly regardless of active search list options
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [formData, setFormData] = useState({
    propertyId: '',
    customerId: '',
    type: 'Rent',
    startDate: '',
    endDate: '',
    amount: '',
    securityDeposit: '',
    notes: ''
  });
  const [file, setFile] = useState(null);

  useEffect(() => {
    loadFormOptions();
  }, []);

  const loadFormOptions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Load only top 15 records initially to speed up initial mount load time
      const [propertiesRes, customersRes] = await Promise.all([
        getProperties({ page_size: 15 }),
        getCustomers({ page_size: 15 })
      ]);

      const propertiesData = propertiesRes.data?.results || propertiesRes.data || [];
      const customersData = customersRes.data?.results || customersRes.data || [];

      setProperties(propertiesData);
      setCustomers(customersData);
    } catch (err) {
      console.error("Failed to load form options:", err);
      setError("Failed to load properties or customers options from backend.");
    } finally {
      setLoading(false);
    }
  };

  // Debounced search effects
  useEffect(() => {
    if (loading) return;
    const timer = setTimeout(() => {
      searchProperties(propertySearch);
    }, 300);
    return () => clearTimeout(timer);
  }, [propertySearch]);

  useEffect(() => {
    if (loading) return;
    const timer = setTimeout(() => {
      searchCustomers(customerSearch);
    }, 300);
    return () => clearTimeout(timer);
  }, [customerSearch]);

  const searchProperties = async (query) => {
    try {
      const res = await getProperties({ search: query, page_size: 15 });
      const data = res.data?.results || res.data || [];
      setProperties(data);
    } catch (err) {
      console.error("Failed to search properties:", err);
    }
  };

  const searchCustomers = async (query) => {
    try {
      const res = await getCustomers({ search: query, page_size: 15 });
      const data = res.data?.results || res.data || [];
      setCustomers(data);
    } catch (err) {
      console.error("Failed to search customers:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.propertyId) {
      setError("Please select a property.");
      return;
    }
    if (!formData.customerId) {
      setError("Please select a tenant/buyer.");
      return;
    }
    if (!file) {
      setError("Please upload an agreement document.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const postData = new FormData();
      postData.append('property_id', formData.propertyId);
      postData.append('customer_id', formData.customerId);
      postData.append('customer_note', formData.notes);
      postData.append('image', file);
      
      if (formData.type === 'Rent') {
        postData.append('rent_amount', formData.amount);
        postData.append('rent_start_date', formData.startDate);
        postData.append('rent_end_date', formData.endDate);
      } else {
        postData.append('purchase_amount', formData.amount);
        postData.append('purchase_date', formData.startDate);
      }

      if (formData.securityDeposit) {
        postData.append('security_amount', formData.securityDeposit);
      }

      postData.append('status', 'active');

      await agreementService.createAgreement(postData);
      navigate('/admin-dashboard/agreements');
    } catch (err) {
      console.error("Failed to create agreement:", err);
      setError(err.response?.data?.error || "Failed to create agreement. Please verify details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm max-w-4xl mx-auto">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600 mb-3" />
        <p className="text-sm text-slate-500 font-medium">Loading form configuration...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header Area */}
      <div>
        <button 
          onClick={() => navigate('/admin-dashboard/agreements')} 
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

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-red-700 animate-fade-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <DashboardCard className="!p-0 border-0 shadow-sm overflow-hidden">
          
          <div className="p-6 sm:p-8 space-y-8">
            
            {/* 2-Column Grid for main fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Custom Searchable Scrollable Property Dropdown */}
              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                  Property <span className="text-red-500">*</span>
                </label>
                <div 
                  onClick={() => {
                    setIsPropertyDropdownOpen(!isPropertyDropdownOpen);
                    setIsCustomerDropdownOpen(false);
                  }}
                  className={`w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 flex items-center justify-between cursor-pointer transition-all hover:bg-slate-100/50 ${
                    isPropertyDropdownOpen ? 'ring-2 ring-primary-500 bg-white border-transparent' : ''
                  }`}
                >
                  <span className={`text-sm truncate pr-4 ${selectedProperty ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>
                    {selectedProperty 
                      ? `${selectedProperty.title} ($${parseFloat(selectedProperty.price).toLocaleString()})`
                      : 'Select a property...'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isPropertyDropdownOpen ? 'rotate-180' : ''}`} />
                </div>

                {isPropertyDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 cursor-default" 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPropertyDropdownOpen(false);
                      }} 
                    />
                    <div className="absolute z-50 mt-1 w-full bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="p-2 border-b border-slate-100 bg-slate-50/50">
                        <div className="relative">
                          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            placeholder="Type to search properties..."
                            value={propertySearch}
                            onChange={e => setPropertySearch(e.target.value)}
                            onClick={e => e.stopPropagation()}
                            className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary-500"
                          />
                        </div>
                      </div>
                      <ul className="max-h-[280px] overflow-y-auto py-1 divide-y divide-slate-100">
                        {properties.length === 0 ? (
                          <li className="px-4 py-3 text-xs text-slate-400 text-center">No properties available</li>
                        ) : (
                          properties.map(p => (
                            <li
                              key={p.id}
                              onClick={() => {
                                setFormData({ ...formData, propertyId: p.id });
                                setSelectedProperty(p);
                                setIsPropertyDropdownOpen(false);
                                setPropertySearch('');
                              }}
                              className="px-4 py-2.5 text-xs text-slate-700 hover:bg-primary-50 hover:text-primary-700 cursor-pointer transition-colors flex justify-between items-center"
                            >
                              <span className="font-medium truncate pr-4">{p.title}</span>
                              <span className="font-bold text-slate-900 shrink-0">${parseFloat(p.price).toLocaleString()}</span>
                            </li>
                          ))
                        )}
                      </ul>
                    </div>
                  </>
                )}
              </div>

              {/* Custom Searchable Scrollable Tenant Dropdown */}
              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                  Tenant / Buyer <span className="text-red-500">*</span>
                </label>
                <div 
                  onClick={() => {
                    setIsCustomerDropdownOpen(!isCustomerDropdownOpen);
                    setIsPropertyDropdownOpen(false);
                  }}
                  className={`w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 flex items-center justify-between cursor-pointer transition-all hover:bg-slate-100/50 ${
                    isCustomerDropdownOpen ? 'ring-2 ring-primary-500 bg-white border-transparent' : ''
                  }`}
                >
                  <span className={`text-sm truncate pr-4 ${selectedCustomer ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>
                    {selectedCustomer 
                      ? `${selectedCustomer.user?.name || selectedCustomer.user?.email} (CNIC: ${selectedCustomer.cnic})`
                      : 'Select a customer profile...'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isCustomerDropdownOpen ? 'rotate-180' : ''}`} />
                </div>

                {isCustomerDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 cursor-default" 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsCustomerDropdownOpen(false);
                      }} 
                    />
                    <div className="absolute z-50 mt-1 w-full bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="p-2 border-b border-slate-100 bg-slate-50/50">
                        <div className="relative">
                          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            placeholder="Type to search tenants..."
                            value={customerSearch}
                            onChange={e => setCustomerSearch(e.target.value)}
                            onClick={e => e.stopPropagation()}
                            className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary-500"
                          />
                        </div>
                      </div>
                      <ul className="max-h-[280px] overflow-y-auto py-1 divide-y divide-slate-100">
                        {customers.length === 0 ? (
                          <li className="px-4 py-3 text-xs text-slate-400 text-center">No customer profiles found</li>
                        ) : (
                          customers.map(c => (
                            <li
                              key={c.id}
                              onClick={() => {
                                setFormData({ ...formData, customerId: c.id });
                                setSelectedCustomer(c);
                                setIsCustomerDropdownOpen(false);
                                setCustomerSearch('');
                              }}
                              className="px-4 py-2.5 text-xs text-slate-700 hover:bg-primary-50 hover:text-primary-700 cursor-pointer transition-colors flex flex-col gap-0.5"
                            >
                              <span className="font-semibold text-slate-800">{c.user?.name || 'No Name'}</span>
                              <span className="text-slate-500 text-3xs flex gap-2">
                                <span>{c.user?.email}</span>
                                <span>•</span>
                                <span>CNIC: {c.cnic}</span>
                              </span>
                            </li>
                          ))
                        )}
                      </ul>
                    </div>
                  </>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                  Agreement Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3 h-11">
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, type: 'Rent', endDate: ''})}
                    className={`rounded-lg font-medium transition-colors cursor-pointer ${formData.type === 'Rent' ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                  >
                    Rent / Lease
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, type: 'Buy', endDate: ''})}
                    className={`rounded-lg font-medium transition-colors cursor-pointer ${formData.type === 'Buy' ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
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
                  <FileText className="w-8 h-8 text-blue-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{file.name || 'document_signed.pdf'}</p>
                    <p className="text-xs text-slate-500">Document Uploaded Successfully</p>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setFile(null)} 
                    className="px-3 py-1.5 text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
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
                    onChange={(e) => setFile(e.target.files[0])}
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
              onClick={() => navigate('/admin-dashboard/agreements')}
              className="px-6 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isSubmitting || !file}
              className="px-8 py-2.5 rounded-xl font-bold text-white bg-primary-600 hover:bg-primary-700 shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[180px]"
            >
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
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
