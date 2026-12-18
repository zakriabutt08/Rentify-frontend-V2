import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, Heart, Star, ImageOff } from 'lucide-react';
import { getProperties } from '../api/propertyService';
import { getImageUrl } from '../utils/imageUrl';

export default function FeaturedProperties() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    getProperties({ page_size: 3 })
      .then(({ data }) => setProperties(Array.isArray(data) ? data.slice(0, 3) : (data.results || []).slice(0, 3)))
      .catch((error) => console.error('Failed to load featured properties:', error));
  }, []);

  return (
    <section className="py-24 bg-white" id="properties">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured Properties
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Handpicked premium properties suitable for various lifestyles and budgets.
            </p>
          </div>
          <Link to="/properties" className="mt-6 md:mt-0 text-primary-600 font-medium hover:text-primary-700 flex items-center group transition-colors">
            View All Properties
            <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                {property.images?.[0]?.image ? (
                  <img
                    src={getImageUrl(property.images[0].image)}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-100"><ImageOff className="w-10 h-10 text-slate-300" /></div>
                )}
                
                {/* Badges/Tags */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold rounded-full shadow-sm capitalize">For {property.rent_or_buy}</span>
                </div>
                
                {/* Like Button */}
                <button className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white backdrop-blur-md rounded-full text-slate-400 hover:text-red-500 transition-colors shadow-sm">
                  <Heart className="w-5 h-5" />
                </button>

                {/* Price Tag */}
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white px-4 py-2 rounded-lg font-semibold shadow-lg">
                  ${Number(property.price || 0).toLocaleString()} {property.rent_or_buy === 'rent' && <span className="text-sm font-normal text-slate-300">/mo</span>}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{property.title}</h3>
                  <div className="flex items-center text-amber-500 text-sm font-bold bg-amber-50 px-2 py-1 rounded-md"><Star className="w-4 h-4 mr-1 fill-current" />Featured</div>
                </div>
                
                <div className="flex items-center text-slate-500 mb-6">
                  <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                  <span className="text-sm truncate">{property.address || property.city}</span>
                </div>

                {/* Features inline */}
                <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-100 mb-6">
                  <div className="flex flex-col items-center">
                    <Bed className="w-5 h-5 text-slate-400 mb-1" />
                    <span className="text-xs font-medium text-slate-700">{property.bedroom || 0} Beds</span>
                  </div>
                  <div className="flex flex-col items-center border-l border-r border-slate-100">
                    <Bath className="w-5 h-5 text-slate-400 mb-1" />
                    <span className="text-xs font-medium text-slate-700">{property.washroom || 0} Baths</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Square className="w-5 h-5 text-slate-400 mb-1" />
                    <span className="text-xs font-medium text-slate-700">{property.area || 0} sqft</span>
                  </div>
                </div>

                <Link to={`/properties/${property.id}`} className="block text-center w-full py-3 bg-primary-50 text-primary-700 font-semibold rounded-xl hover:bg-primary-600 hover:text-white transition-colors duration-300">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
