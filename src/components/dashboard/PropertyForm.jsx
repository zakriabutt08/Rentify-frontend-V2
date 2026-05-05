import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, MapPin, DollarSign, Home, CheckCircle2 } from 'lucide-react';
import Input from '../ui/Input';

export default function PropertyForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    purpose: 'Rent',
    type: 'Apartment',
    location: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard/properties');
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Add New Property</h2>
          <p className="text-slate-500 mt-1">Fill in the details below to list a new property on the platform.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* Basic Info Section */}
        <div className="p-6 sm:p-8 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Home className="w-5 h-5 text-primary-600" />
            Basic Information
          </h3>
          
          <div className="space-y-6">
            <Input 
              label="Property Title"
              placeholder="e.g. Modern Studio Apartment in Downtown"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                Description
              </label>
              <textarea 
                rows="4" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all resize-none"
                placeholder="Describe the property, its amenities, and nearby public transport..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                  Purpose
                </label>
                <div className="grid grid-cols-2 gap-3 h-11">
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, purpose: 'Rent'})}
                    className={`rounded-lg font-medium transition-colors ${formData.purpose === 'Rent' ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                  >
                    For Rent
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, purpose: 'Buy'})}
                    className={`rounded-lg font-medium transition-colors ${formData.purpose === 'Buy' ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                  >
                    For Sale
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                  Property Type
                </label>
                <select 
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Villa</option>
                  <option>Commercial</option>
                  <option>Land</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing & Location Section */}
        <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            Pricing & Location
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Input 
                label={`Price ${formData.purpose === 'Rent' ? 'per month' : ''}`}
                type="number"
                placeholder="5000"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
                className="pl-9"
              />
              <span className="absolute left-4 top-[38px] text-slate-500 font-medium">$</span>
            </div>
            
            <div className="relative">
              <Input 
                label="Location / Address"
                placeholder="123 Main St, New York, NY"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
                className="pl-10"
              />
              <MapPin className="absolute left-3.5 top-[38px] w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Media Upload Section */}
        <div className="p-6 sm:p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Upload className="w-5 h-5 text-blue-600" />
            Media & Images
          </h3>
          
          <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 hover:border-primary-500 transition-colors bg-slate-50 flex flex-col items-center justify-center text-center cursor-pointer group">
            <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:bg-primary-50 transition-colors">
              <Upload className="w-8 h-8 text-slate-400 group-hover:text-primary-600" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Click to upload images</h4>
            <p className="text-xs text-slate-500 max-w-xs">SVG, PNG, JPG or GIF (max. 800x400px). First image will be the cover.</p>
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-4">
          <button 
            type="button"
            onClick={() => navigate('/dashboard/properties')}
            className="px-6 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-2.5 rounded-xl font-bold text-white bg-primary-600 hover:bg-primary-700 shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[160px]"
          >
            {isSubmitting ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                Publish Listing
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
