import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  MapPin,
  Eye,
  Heart,
} from "lucide-react";
import { getProperties } from "../../api/propertyService";

export default function PropertiesList({ role }) {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock properties data
  // const mockProperties = [
  //   { id: 1, title: "Modern Studio", location: "Downtown", price: 1500, type: "Apartment", purpose: "Rent", status: "Active", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&q=80" },
  //   { id: 2, title: "Luxury House", location: "Suburbs", price: 850000, type: "House", purpose: "Buy", status: "Active", image: "https://images.unsplash.com/photo-1613490901264-fa090b83e604?w=500&q=80" },
  //   { id: 3, title: "Commercial Space", location: "Business Dist", price: 5000, type: "Commercial", purpose: "Rent", status: "Pending", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80" },
  // ];

  useEffect(() => {
    fetchProperties();
  }, [filter, searchQuery]);

  const fetchProperties = async () => {
    try {
      setLoading(true);

      const params = {
        search: searchQuery,
        type: filter !== "All" ? filter.toLowerCase() : undefined,
      };

      const res = await getProperties(params);

      setProperties(res.data.results); // because pagination
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {role === "admin" ? "Manage Properties" : "Properties"}
          </h2>
          <p className="text-slate-500 mt-1">
            {role === "admin"
              ? "View and manage all properties in the platform."
              : "Browse or view your saved properties."}
          </p>
        </div>

        {role === "admin" && (
          <Link
            to="/dashboard/properties/new"
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            Add New Property
          </Link>
        )}
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search properties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar">
          {["All", "Rent", "Buy"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filter === f
                  ? "bg-primary-50 text-primary-700 border border-primary-200"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
            >
              {f}
            </button>
          ))}
          <button className="px-3 py-2 bg-white text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center gap-2 ml-2">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">More Filters</span>
          </button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-md transition-shadow group flex flex-col"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold rounded-lg shadow-sm">
                  For {property.purpose}
                </span>
                <span
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg shadow-sm backdrop-blur-sm ${property.status === "Active"
                      ? "bg-emerald-500/90 text-white"
                      : "bg-amber-500/90 text-white"
                    }`}
                >
                  {property.status}
                </span>
              </div>

              {role === "user" && (
                <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 hover:bg-white transition-all shadow-sm">
                  <Heart className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Details */}
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900 line-clamp-1">
                  {property.title}
                </h3>
                <span className="font-bold text-primary-600 ml-2">
                  ${property.price.toLocaleString()}
                  {property.purpose === "Rent" && (
                    <span className="text-xs text-slate-500 font-normal">
                      /mo
                    </span>
                  )}
                </span>
              </div>

              <div className="flex items-center text-slate-500 text-sm mb-4">
                <MapPin className="w-4 h-4 mr-1 opacity-70" />
                {property.location}
              </div>

              {/* Actions Footer */}
              <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded-md">
                  {property.type}
                </span>

                <div className="flex items-center gap-2">
                  {role === "admin" ? (
                    <>
                      <button
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                      <Eye className="w-4 h-4" />
                      Details
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
