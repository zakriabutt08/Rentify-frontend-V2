import { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, Bed, Bath, Square, Heart, SlidersHorizontal, ChevronDown, ImageOff, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getProperties, getPropertyCategories, getPropertyTypes } from '../api/propertyService';
import { getImageUrl } from '../utils/imageUrl';

export default function PropertiesPage() {
  const [purpose, setPurpose] = useState('rent'); // 'rent' or 'buy'
  const [selectedCategory, setSelectedCategory] = useState(''); // category id
  const [selectedType, setSelectedType] = useState(''); // type id
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Recommended');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    bedrooms: 'Any',
    washrooms: 'Any',
    location: 'All'
  });

  const [properties, setProperties] = useState([]);
  const [categories, setCategories] = useState([]);
  const [allTypes, setAllTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load category and type metadata on mount
  useEffect(() => {
    const loadFiltersData = async () => {
      try {
        const [categoriesRes, typesRes] = await Promise.all([
          getPropertyCategories(),
          getPropertyTypes()
        ]);
        
        const categoriesData = categoriesRes.data;
        const typesData = typesRes.data;
        
        setCategories(Array.isArray(categoriesData) ? categoriesData : categoriesData.results || []);
        setAllTypes(Array.isArray(typesData) ? typesData : typesData.results || []);
      } catch (err) {
        console.error("Failed to load filter metadata:", err);
      }
    };
    loadFiltersData();
  }, []);

  // Reset selected type if it does not belong to the selected category
  useEffect(() => {
    if (selectedCategory && selectedType) {
      const typeObj = allTypes.find(t => t.id === Number(selectedType) || t.id === selectedType);
      if (typeObj && typeObj.category !== Number(selectedCategory) && typeObj.category !== selectedCategory) {
        setSelectedType('');
      }
    }
  }, [selectedCategory, selectedType, allTypes]);

  // Load properties from the backend
  useEffect(() => {
    let isCurrentRequest = true;

    const fetchPropertiesData = async () => {
      try {
        setLoading(true);
        setError(null);

        // The API paginates by default. Fetch every page so client-side filters
        // (price, bedrooms, washrooms and location) work across all matches.
        const allProperties = [];
        let page = 1;
        let hasNextPage = true;

        while (hasNextPage) {
          const res = await getProperties({
            type: purpose,
            ...(selectedCategory ? { category_id: selectedCategory } : {}),
            ...(selectedType ? { type_id: selectedType } : {}),
            ...(searchQuery ? { search: searchQuery } : {}),
            page_size: 100,
            page,
          });
          const data = res.data;

          if (Array.isArray(data)) {
            allProperties.push(...data);
            hasNextPage = false;
          } else {
            allProperties.push(...(data.results || []));
            hasNextPage = Boolean(data.next);
            page += 1;
          }
        }

        if (isCurrentRequest) setProperties(allProperties);
      } catch (err) {
        console.error("Failed to fetch properties:", err);
        if (isCurrentRequest) setError("Failed to load properties. Please try again.");
      } finally {
        if (isCurrentRequest) setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchPropertiesData();
    }, 300);

    return () => {
      isCurrentRequest = false;
      clearTimeout(delayDebounce);
    };
  }, [purpose, selectedCategory, selectedType, searchQuery]);

  // Filter types based on selected category (for dropdown display)
  const filteredTypesDropdown = useMemo(() => {
    if (!selectedCategory) return allTypes;
    return allTypes.filter(t => t.category === Number(selectedCategory) || t.category === selectedCategory);
  }, [allTypes, selectedCategory]);

  // Deriving locations dynamically from fetched properties
  const locations = useMemo(() => {
    const allCities = properties
      .map(p => p.city)
      .filter((city) => typeof city === 'string' && city.trim() !== '');
    return ["All", ...new Set(allCities)];
  }, [properties]);

  const bedroomOptions = ["Any", "1", "2", "3", "4+"];
  const washroomOptions = ["Any", "1", "2", "3", "4+"];

  // Filter properties client-side based on location, price, bedroom, washroom
  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      // Location filter (city)
      if (filters.location !== "All" && property.city !== filters.location) return false;
      
      // Bedrooms filter
      if (filters.bedrooms !== "Any") {
        const beds = Number(property.bedroom) || 0;
        if (filters.bedrooms === "4+" && beds < 4) return false;
        if (filters.bedrooms !== "4+" && beds !== parseInt(filters.bedrooms)) return false;
      }

      // Washrooms filter
      if (filters.washrooms !== "Any") {
        const baths = Number(property.washroom) || 0;
        if (filters.washrooms === "4+" && baths < 4) return false;
        if (filters.washrooms !== "4+" && baths !== parseInt(filters.washrooms)) return false;
      }
      
      // Price filters
      if (filters.minPrice) {
        const minVal = parseInt(filters.minPrice);
        const priceVal = parseFloat(property.price || 0);
        if (priceVal < minVal) return false;
      }
      if (filters.maxPrice) {
        const maxVal = parseInt(filters.maxPrice);
        const priceVal = parseFloat(property.price || 0);
        if (priceVal > maxVal) return false;
      }
      
      return true;
    }).sort((a, b) => {
      const priceA = parseFloat(a.price || 0);
      const priceB = parseFloat(b.price || 0);
      if (sortBy === 'Price: Low to High') return priceA - priceB;
      if (sortBy === 'Price: High to Low') return priceB - priceA;
      // Default: Newest first
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  }, [properties, filters, sortBy]);

  const formatPrice = (price) => {
    const numPrice = parseFloat(price) || 0;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(numPrice);
  };

  // Helper to get the first image URL from the property
  const getPropertyImage = (property) => {
    if (property.images && property.images.length > 0) {
      return getImageUrl(property.images[0].image);
    }
    return null;
  };

  const handleResetFilters = () => {
    setFilters({ minPrice: '', maxPrice: '', bedrooms: 'Any', washrooms: 'Any', location: 'All' });
    setSelectedCategory('');
    setSelectedType('');
    setSearchQuery('');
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
              onClick={() => setPurpose('rent')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${purpose === 'rent' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
            >
              For Rent
            </button>
            <button 
              onClick={() => setPurpose('buy')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${purpose === 'buy' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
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
                  onClick={handleResetFilters}
                  className="text-sm text-primary-600 font-medium hover:text-primary-700 hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Location Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Location (City)</label>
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

              {/* Property Type Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Property Type</label>
                <div className="relative">
                  <select 
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-medium"
                  >
                    <option value="">All Types</option>
                    {filteredTypesDropdown.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Price Range ({purpose === 'rent' ? '/mo' : ''})</label>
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
                      type="button"
                      onClick={() => setFilters({...filters, bedrooms: bed})}
                      className={`py-2 rounded-lg text-xs font-semibold transition-all ${filters.bedrooms === bed ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
                    >
                      {bed}
                    </button>
                  ))}
                </div>
              </div>

              {/* Washrooms Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Washrooms</label>
                <div className="grid grid-cols-5 gap-2">
                  {washroomOptions.map(wash => (
                    <button
                      key={wash}
                      type="button"
                      onClick={() => setFilters({...filters, washrooms: wash})}
                      className={`py-2 rounded-lg text-xs font-semibold transition-all ${filters.washrooms === wash ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
                    >
                      {wash}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:bg-primary-700 transition-colors lg:hidden"
              >
                Close Filters
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            
            {/* Top Toolbar: Tabs, Search, Sort */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-8">
              
              {/* Category Tabs */}
              <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-4 pb-2 border-b border-slate-100">
                <button
                  onClick={() => {
                    setSelectedCategory("");
                    setSelectedType("");
                  }}
                  className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition-colors ${selectedCategory === "" ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  All Categories
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSelectedType("");
                    }}
                    className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition-colors ${Number(selectedCategory) === cat.id || selectedCategory === cat.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {cat.name}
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
                    placeholder="Search by title or address..."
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

            {/* Properties List Status */}
            {!loading && !error && (
              <div className="mb-4 text-sm font-medium text-slate-500 animate-fade-in">
                Showing {filteredProperties.length} properties
              </div>
            )}

            {/* Properties Loading State */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <Loader2 className="w-10 h-10 animate-spin text-primary-600 mb-3" />
                <p className="text-slate-500 text-sm">Loading properties...</p>
              </div>
            ) : error ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm flex flex-col items-center">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 text-red-500">
                  <SlidersHorizontal className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Error Loading Properties</h3>
                <p className="text-slate-500 max-w-md mb-6">{error}</p>
                <button 
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-md"
                >
                  Retry & Reset
                </button>
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => {
                  const imageUrl = getPropertyImage(property);
                  return (
                    <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                      {/* Image Container */}
                      <div className="relative h-56 overflow-hidden bg-slate-100">
                        {imageUrl ? (
                          <img 
                            src={imageUrl} 
                            alt={property.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageOff className="w-10 h-10 text-slate-300" />
                          </div>
                        )}
                        
                        {/* Badges/Tags */}
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold rounded-full shadow-sm capitalize">
                            For {property.rent_or_buy}
                          </span>
                          {(property.property_type_name || property.property_category_name) && (
                            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold rounded-full shadow-sm capitalize">
                              {property.property_type_name || property.property_category_name}
                            </span>
                          )}
                        </div>
                        
                        {/* Like Button */}
                        <button className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white backdrop-blur-md rounded-full text-slate-400 hover:text-red-500 transition-colors shadow-sm">
                          <Heart className="w-4 h-4" />
                        </button>
  
                        {/* Price Tag */}
                        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md text-slate-900 px-3 py-1.5 rounded-lg shadow-lg border border-slate-100/50">
                          <span className="font-bold text-lg">{formatPrice(property.price)}</span>
                          {property.rent_or_buy === 'rent' && <span className="text-xs font-medium text-slate-500 ml-1">/mo</span>}
                        </div>
                      </div>
  
                      {/* Card Content */}
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-primary-600 transition-colors">{property.title}</h3>
                        </div>
                        
                        <div className="flex items-center text-slate-500 mb-4 h-5">
                          <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                          <span className="text-sm truncate">{property.address || property.city}</span>
                        </div>
  
                        {/* Features inline */}
                        <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 mt-auto mb-4 bg-slate-50 rounded-xl px-2">
                          <div className="flex items-center justify-center gap-1">
                            <Bed className="w-4 h-4 text-primary-500" />
                            <span className="text-xs font-bold text-slate-700">{property.bedroom || 0} <span className="text-slate-400 font-normal hidden sm:inline">Beds</span></span>
                          </div>
                          <div className="flex items-center justify-center gap-1 border-x border-slate-200">
                            <Bath className="w-4 h-4 text-primary-500" />
                            <span className="text-xs font-bold text-slate-700">{property.washroom || 0} <span className="text-slate-400 font-normal hidden sm:inline">Baths</span></span>
                          </div>
                          <div className="flex items-center justify-center gap-1">
                            <Square className="w-4 h-4 text-primary-500" />
                            <span className="text-xs font-bold text-slate-700">{property.area || 0} <span className="text-slate-400 font-normal hidden sm:inline">sqft</span></span>
                          </div>
                        </div>
  
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-slate-500 text-xs font-semibold">
                            <span className={`capitalize px-2.5 py-0.5 rounded-md text-2xs font-bold ${
                              property.status === 'active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                            }`}>{property.status || 'Active'}</span>
                          </div>
                          <Link to={`/properties/${property.id}`} className="text-sm font-bold text-primary-600 hover:text-primary-700 hover:underline">
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-400">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No properties found</h3>
                <p className="text-slate-500 max-w-md">
                  We couldn't find any properties matching your current filters. Try adjusting your search criteria or filters.
                </p>
                <button 
                  onClick={handleResetFilters}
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
