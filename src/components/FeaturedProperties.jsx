import { MapPin, Bed, Bath, Square, Heart, Star } from 'lucide-react';

export default function FeaturedProperties() {
  const properties = [
    {
      id: 1,
      title: "Luxury Penthouse Suite",
      location: "Downtown Metropolis, NY",
      price: "3,500",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      beds: 3,
      baths: 2,
      sqft: "2,100",
      rating: 4.9,
      tag: "Featured"
    },
    {
      id: 2,
      title: "Modern Minimalist Villa",
      location: "Beverly Hills, CA",
      price: "8,200",
      image: "https://images.unsplash.com/photo-1613490901264-fa090b83e604?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      beds: 5,
      baths: 4,
      sqft: "4,500",
      rating: 4.8,
      tag: "New"
    },
    {
      id: 3,
      title: "Cozy Family Home",
      location: "Austin Suburbs, TX",
      price: "2,100",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      beds: 4,
      baths: 2.5,
      sqft: "1,850",
      rating: 4.7,
      tag: null
    }
  ];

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
          <button className="mt-6 md:mt-0 text-primary-600 font-medium hover:text-primary-700 flex items-center group transition-colors">
            View All Properties
            <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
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
                </div>
                
                {/* Like Button */}
                <button className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white backdrop-blur-md rounded-full text-slate-400 hover:text-red-500 transition-colors shadow-sm">
                  <Heart className="w-5 h-5" />
                </button>

                {/* Price Tag */}
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white px-4 py-2 rounded-lg font-semibold shadow-lg">
                  ${property.price} <span className="text-sm font-normal text-slate-300">/mo</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{property.title}</h3>
                  <div className="flex items-center text-amber-500 text-sm font-bold bg-amber-50 px-2 py-1 rounded-md">
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    {property.rating}
                  </div>
                </div>
                
                <div className="flex items-center text-slate-500 mb-6">
                  <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                  <span className="text-sm truncate">{property.location}</span>
                </div>

                {/* Features inline */}
                <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-100 mb-6">
                  <div className="flex flex-col items-center">
                    <Bed className="w-5 h-5 text-slate-400 mb-1" />
                    <span className="text-xs font-medium text-slate-700">{property.beds} Beds</span>
                  </div>
                  <div className="flex flex-col items-center border-l border-r border-slate-100">
                    <Bath className="w-5 h-5 text-slate-400 mb-1" />
                    <span className="text-xs font-medium text-slate-700">{property.baths} Baths</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Square className="w-5 h-5 text-slate-400 mb-1" />
                    <span className="text-xs font-medium text-slate-700">{property.sqft} sqft</span>
                  </div>
                </div>

                <button className="w-full py-3 bg-primary-50 text-primary-700 font-semibold rounded-xl hover:bg-primary-600 hover:text-white transition-colors duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
