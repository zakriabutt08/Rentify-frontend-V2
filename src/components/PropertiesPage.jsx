import { useState, useMemo } from 'react';
import { Search, MapPin, Bed, Bath, Square, Heart, Star, SlidersHorizontal, ChevronDown } from 'lucide-react';

export default function PropertiesPage() {
  const [purpose, setPurpose] = useState('Rent');
  const [propertyType, setPropertyType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Recommended');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    bedrooms: 'Any',
    location: 'All'
  });

  // Mock properties data
  const mockProperties = [
    { id: 1, title: "Modern Studio Apartment", location: "Downtown", type: "Apartment", purpose: "Rent", price: 1500, beds: 1, baths: 1, sqft: "650", rating: 4.8, image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Featured" },
    { id: 2, title: "Luxury Family House", location: "Suburbs", type: "House", purpose: "Buy", price: 850000, beds: 4, baths: 3, sqft: "2800", rating: 4.9, image: "https://images.unsplash.com/photo-1613490901264-fa090b83e604?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "New" },
    { id: 3, title: "Commercial Office Space", location: "Business District", type: "Commercial", purpose: "Rent", price: 5000, beds: 0, baths: 2, sqft: "1500", rating: 4.5, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: null },
    { id: 4, title: "Cozy Suburban Villa", location: "Suburbs", type: "House", purpose: "Rent", price: 2800, beds: 3, baths: 2, sqft: "1900", rating: 4.7, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: null },
    { id: 5, title: "High-rise Penthouse", location: "Downtown", type: "Apartment", purpose: "Buy", price: 1200000, beds: 3, baths: 3.5, sqft: "3200", rating: 5.0, image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Premium" },
    { id: 6, title: "Boutique Retail Building", location: "Downtown", type: "Building", purpose: "Rent", price: 8500, beds: 0, baths: 4, sqft: "4500", rating: 4.6, image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Investment" },
  ];

  const locations = ["All", "Downtown", "Suburbs", "Business District"];
  const propertyTypes = ["All", "Apartment", "House", "Building", "Commercial"];
  const bedroomOptions = ["Any", "1", "2", "3", "4+"];

  const filteredProperties = useMemo(() => {
    return mockProperties.filter(property => {
      // Purpose filter
      if (property.purpose !== purpose) return false;
      
      // Type filter
      if (propertyType !== "All" && property.type !== propertyType) return false;
      
      // Location filter
      if (filters.location !== "All" && property.location !== filters.location) return false;
      
      // Bedrooms filter
      if (filters.bedrooms !== "Any") {
        if (filters.bedrooms === "4+" && property.beds < 4) return false;
        if (filters.bedrooms !== "4+" && property.beds !== parseInt(filters.bedrooms)) return false;
      }
      
      // Price filters
      if (filters.minPrice && property.price < parseInt(filters.minPrice)) return false;
      if (filters.maxPrice && property.price > parseInt(filters.maxPrice)) return false;
      
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return property.title.toLowerCase().includes(query) || property.location.toLowerCase().includes(query);
      }
      
      return true;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      // Default recommended sorting (mock)
      return b.rating - a.rating;
    });
  }, [purpose, propertyType, filters, searchQuery, sortBy]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Purpose Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Discover Properties</h1>
            <p className="text-slate-500 mt-1">Find the perfect property that fits your needs.</p>
          </div>
          
          <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 inline-flex">
            <button 
              onClick={() => setPurpose('Rent')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${purpose === 'Rent' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
            >
              For Rent
            </button>
            <button 
              onClick={() => setPurpose('Buy')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${purpose === 'Buy' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
            >
              For Buy
            </button>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-4">
            <button 
              onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 shadow-sm"
            >
              <SlidersHorizontal className="w-5 h-5" />
              {isMobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>

          {/* Left Sidebar Filters */}
          <div className={`lg:col-span-1 space-y-6 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-primary-600" />
                  Filters
                </h3>
                <button 
                  onClick={() => setFilters({ minPrice: '', maxPrice: '', bedrooms: 'Any', location: 'All' })}
                  className="text-sm text-primary-600 font-medium hover:text-primary-700 hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Location Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                <div className="relative">
                  <select 
                    value={filters.location}
                    onChange={(e) => setFilters({...filters, location: e.target.value})}
                    className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-medium"
                  >
                    {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Price Range ({purpose === 'Rent' ? '/mo' : ''})</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="number" 
                    placeholder="Min" 
                    value={filters.minPrice}
                    onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                  />
                  <span className="text-slate-400">-</span>
                  <input 
                    type="number" 
                    placeholder="Max" 
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                  />
                </div>
              </div>

              {/* Bedrooms Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Bedrooms</label>
                <div className="grid grid-cols-5 gap-2">
                  {bedroomOptions.map(bed => (
                    <button
                      key={bed}
                      onClick={() => setFilters({...filters, bedrooms: bed})}
                      className={`py-2 rounded-lg text-sm font-semibold transition-all ${filters.bedrooms === bed ? 'bg-primary-600 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
                    >
                      {bed}
                    </button>
                  ))}
                </div>
              </div>

              <button className="w-full py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:bg-primary-700 transition-colors">
                Apply Filters
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            
            {/* Top Toolbar: Tabs, Search, Sort */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-8">
              
              {/* Type Tabs */}
              <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-4 pb-2 border-b border-slate-100">
                {propertyTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setPropertyType(type)}
                    className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition-colors ${propertyType === type ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                {/* Search Bar */}
                <div className="relative w-full sm:max-w-md">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title or location..."
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  />
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-sm text-slate-500 font-medium whitespace-nowrap">Sort by:</span>
                  <div className="relative w-full sm:w-auto">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2.5 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-medium text-sm w-full"
                    >
                      <option>Recommended</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Properties Grid */}
            <div className="mb-4 text-sm font-medium text-slate-500">
              Showing {filteredProperties.length} properties
            </div>

            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                    {/* Image Container */}
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={property.image} 
                        alt={property.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                      />
                      
                      {/* Badges/Tags */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        {property.tag && (
                          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold rounded-full shadow-sm">
                            {property.tag}
                          </span>
                        )}
                        <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold rounded-full shadow-sm">
                          {property.type}
                        </span>
                      </div>
                      
                      {/* Like Button */}
                      <button className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white backdrop-blur-md rounded-full text-slate-400 hover:text-red-500 transition-colors shadow-sm">
                        <Heart className="w-4 h-4" />
                      </button>

                      {/* Price Tag */}
                      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md text-slate-900 px-3 py-1.5 rounded-lg shadow-lg border border-slate-100/50">
                        <span className="font-bold text-lg">{formatPrice(property.price)}</span>
                        {purpose === 'Rent' && <span className="text-xs font-medium text-slate-500 ml-1">/mo</span>}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-primary-600 transition-colors">{property.title}</h3>
                      </div>
                      
                      <div className="flex items-center text-slate-500 mb-4 h-5">
                        <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span className="text-sm truncate">{property.location}</span>
                      </div>

                      {/* Features inline */}
                      <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 mt-auto mb-4 bg-slate-50 rounded-xl px-2">
                        <div className="flex items-center justify-center gap-1">
                          <Bed className="w-4 h-4 text-primary-500" />
                          <span className="text-xs font-bold text-slate-700">{property.beds} <span className="text-slate-400 font-normal hidden sm:inline">Beds</span></span>
                        </div>
                        <div className="flex items-center justify-center gap-1 border-x border-slate-200">
                          <Bath className="w-4 h-4 text-primary-500" />
                          <span className="text-xs font-bold text-slate-700">{property.baths} <span className="text-slate-400 font-normal hidden sm:inline">Baths</span></span>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                          <Square className="w-4 h-4 text-primary-500" />
                          <span className="text-xs font-bold text-slate-700">{property.sqft} <span className="text-slate-400 font-normal hidden sm:inline">sqft</span></span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-amber-500 text-xs font-bold">
                          <Star className="w-4 h-4 mr-1 fill-amber-400 text-amber-400" />
                          {property.rating}
                        </div>
                        <button className="text-sm font-bold text-primary-600 hover:text-primary-700 hover:underline">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No properties found</h3>
                <p className="text-slate-500 max-w-md">
                  We couldn't find any properties matching your current filters. Try adjusting your search criteria or price range.
                </p>
                <button 
                  onClick={() => {
                    setFilters({ minPrice: '', maxPrice: '', bedrooms: 'Any', location: 'All' });
                    setSearchQuery('');
                    setPropertyType('All');
                  }}
                  className="mt-6 px-6 py-2.5 bg-primary-50 text-primary-700 font-semibold rounded-xl hover:bg-primary-100 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
