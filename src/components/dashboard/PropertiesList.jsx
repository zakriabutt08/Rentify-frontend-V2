import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  MapPin,
  Eye,
  Heart,
  Loader2,
  Building,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  ImageOff,
} from "lucide-react";
import {
  getProperties,
  deleteProperty,
  getPropertyCategories,
  getTypesForCategory,
} from "../../api/propertyService";
import { getImageUrl } from "../../utils/imageUrl";

const FILTER_TABS = [
  { label: "Available", value: undefined },
  { label: "All", value: "all" },
  { label: "Rented", value: "rent" },
  { label: "Sold", value: "sold" },
  { label: "On Hold", value: "hold" },
  { label: "Pending", value: "pending" },
];

const TYPE_TABS = [
  { label: "All Types", value: undefined },
  { label: "Rent", value: "rent" },
  { label: "Buy", value: "buy" },
];

export default function PropertiesList({ role }) {
  const navigate = useNavigate();
  const [filterType, setFilterType] = useState(undefined);
  const [typeFilter, setTypeFilter] = useState(undefined);
  const [searchQuery, setSearchQuery] = useState("");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  // Category & Type filters
  const [categories, setCategories] = useState([]);
  const [types, setTypes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [typesLoading, setTypesLoading] = useState(false);

  // Pagination
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Load categories on mount
  useEffect(() => {
    loadCategories();
  }, []);

  // Load types when category changes
  useEffect(() => {
    if (selectedCategory) {
      loadTypesForCategory(selectedCategory);
    } else {
      setTypes([]);
      setSelectedType("");
    }
  }, [selectedCategory]);

  const loadCategories = async () => {
    try {
      const res = await getPropertyCategories();
      const data = res.data;
      setCategories(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Failed to load categories:", err);
    }
  };

  const loadTypesForCategory = async (categoryId) => {
    try {
      setTypesLoading(true);
      const res = await getTypesForCategory(categoryId);
      const data = res.data;
      setTypes(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Failed to load types:", err);
      setTypes([]);
    } finally {
      setTypesLoading(false);
    }
  };

  const fetchProperties = useCallback(async () => {
    try {
      if (role === "admin" && page > 1) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const params = {};
      if (debouncedSearch) params.search = debouncedSearch;
      if (typeFilter) params.type = typeFilter;
      if (filterType) params.filter_type = filterType;
      if (selectedCategory) params.category_id = selectedCategory;
      if (selectedType) params.type_id = selectedType;
      if (role === "admin") params.page_size = 12;
      params.page = page;

      const res = await getProperties(params);
      const data = res.data;

      // DRF pagination: { count, next, previous, results }
      const results = data.results || [];
      setProperties((current) =>
        role === "admin" && page > 1 ? [...current, ...results] : results
      );
      setTotalCount(data.count || 0);
      setNextPage(data.next);
      setPrevPage(data.previous);
    } catch (err) {
      console.error("Failed to fetch properties:", err);
      setError("Failed to load properties. Please try again.");
      setProperties([]);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [debouncedSearch, typeFilter, filterType, selectedCategory, selectedType, page, role]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filterType, typeFilter, selectedCategory, selectedType]);

  const handleDelete = async (id) => {
    try {
      setDeleting(id);
      await deleteProperty(id);
      setShowDeleteConfirm(null);
      fetchProperties();
    } catch (err) {
      console.error("Failed to delete property:", err);
      alert("Failed to delete property. Please try again.");
    } finally {
      setDeleting(null);
    }
  };

  const basePath = role === "admin" ? "/admin-dashboard" : "/user-dashboard";

  // Helper to get the first image URL from the property
  const getPropertyImage = (property) => {
    if (property.images && property.images.length > 0) {
      return getImageUrl(property.images[0].image);
    }
    return null;
  };

  // Admin requests batches of 12 so each batch fills four rows of three cards.
  const pageSize = role === "admin" ? 12 : 10;
  const totalPages = Math.ceil(totalCount / pageSize);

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
            to={`${basePath}/properties/new`}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            Add New Property
          </Link>
        )}
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 space-y-4">
        {/* Top row: Search + Type filters */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Search */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-colors"
            />
          </div>

          {/* Type Filters (Rent / Buy) */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar">
            {TYPE_TABS.map((t) => (
              <button
                key={t.label}
                onClick={() => setTypeFilter(t.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  typeFilter === t.value
                    ? "bg-primary-50 text-primary-700 border border-primary-200"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category & Type filters */}
        <div className="flex flex-col sm:flex-row gap-3 border-t border-slate-100 pt-3">
          <div className="relative w-full sm:max-w-[200px]">
            <select
              className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all appearance-none cursor-pointer"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedType("");
              }}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="relative w-full sm:max-w-[200px]">
            <select
              className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              disabled={!selectedCategory || typesLoading}
            >
              <option value="">
                {!selectedCategory
                  ? "Select category first"
                  : typesLoading
                  ? "Loading..."
                  : "All Types"}
              </option>
              {types.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            {typesLoading && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 animate-spin text-slate-400" />
            )}
          </div>

          {/* Clear filters */}
          {(selectedCategory || selectedType) && (
            <button
              onClick={() => {
                setSelectedCategory("");
                setSelectedType("");
              }}
              className="px-3 h-9 text-xs font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Status filter tabs (admin only) */}
        {role === "admin" && (
          <div className="flex gap-2 overflow-x-auto hide-scrollbar border-t border-slate-100 pt-3">
            {FILTER_TABS.map((f) => (
              <button
                key={f.label}
                onClick={() => setFilterType(f.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  filterType === f.value
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
          <button
            onClick={fetchProperties}
            className="ml-auto text-sm font-bold underline hover:no-underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary-600 mb-3" />
          <p className="text-sm text-slate-500">Loading properties...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && properties.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <Building className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">
            No properties found
          </h3>
          <p className="text-sm text-slate-500 max-w-sm">
            {debouncedSearch
              ? `No results for "${debouncedSearch}". Try a different search term.`
              : "There are no properties matching your filters."}
          </p>
          {role === "admin" && (
            <Link
              to={`${basePath}/properties/new`}
              className="mt-4 flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Your First Property
            </Link>
          )}
        </div>
      )}

      {/* Content Grid */}
      {!loading && !error && properties.length > 0 && (
        <>
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${role === "admin" ? "xl:grid-cols-3" : "xl:grid-cols-4"} gap-6`}>
            {properties.map((property) => {
              const imageUrl = getPropertyImage(property);
              return (
                <div
                  key={property.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-md transition-shadow group flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageOff className="w-10 h-10 text-slate-300" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold rounded-lg shadow-sm capitalize">
                        For {property.rent_or_buy || "—"}
                      </span>
                      <span
                        className={`px-2.5 py-1 text-xs font-bold rounded-lg shadow-sm backdrop-blur-sm ${
                          property.status === "active"
                            ? "bg-emerald-500/90 text-white"
                            : property.status === "inactive"
                            ? "bg-amber-500/90 text-white"
                            : "bg-slate-500/90 text-white"
                        }`}
                      >
                        {property.status || "—"}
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
                      <span className="font-bold text-primary-600 ml-2 whitespace-nowrap">
                        {property.price
                          ? `$${Number(property.price).toLocaleString()}`
                          : "—"}
                        {property.rent_or_buy === "rent" && (
                          <span className="text-xs text-slate-500 font-normal">
                            /mo
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="flex items-center text-slate-500 text-sm mb-2">
                      <MapPin className="w-4 h-4 mr-1 opacity-70 flex-shrink-0" />
                      <span className="line-clamp-1">
                        {property.address || "No address provided"}
                      </span>
                    </div>

                    {property.description && (
                      <p className="text-xs text-slate-400 line-clamp-2 mb-3">
                        {property.description}
                      </p>
                    )}

                    {/* Actions Footer */}
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded-md">
                        {property.property_type_name ||
                          property.property_category_name ||
                          "Property"}
                      </span>

                      <div className="flex items-center gap-2">
                        {role === "admin" ? (
                          <>
                            <Link
                              to={`${basePath}/properties/${property.id}/edit`}
                              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => setShowDeleteConfirm(property.id)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <Link
                            to={`${basePath}/properties/${property.id}`}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            Details
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Admin loads more results in place; user list keeps numbered pagination. */}
          {role === "admin" && nextPage && (
            <div className="flex flex-col items-center gap-2 py-2">
              <p className="text-sm text-slate-500">
                Showing <span className="font-semibold text-slate-700">{properties.length}</span> of{" "}
                <span className="font-semibold text-slate-700">{totalCount}</span> properties
              </p>
              <button
                onClick={() => setPage((current) => current + 1)}
                disabled={loadingMore}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {loadingMore && <Loader2 className="w-4 h-4 animate-spin" />}
                {loadingMore ? "Loading..." : "Load more"}
              </button>
            </div>
          )}

          {role === "user" && totalPages > 1 && (
            <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl shadow-sm border border-slate-200">
              <p className="text-sm text-slate-500">
                Showing page{" "}
                <span className="font-bold text-slate-900">{page}</span> of{" "}
                <span className="font-bold text-slate-900">{totalPages}</span>{" "}
                <span className="hidden sm:inline">
                  ({totalCount} total properties)
                </span>
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={!prevPage}
                  className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={!nextPage}
                  className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full mx-4 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Delete Property
                </h3>
                <p className="text-sm text-slate-500">
                  This action cannot be undone.
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Are you sure you want to permanently delete this property and all
              its associated images?
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                disabled={deleting === showDeleteConfirm}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors disabled:opacity-70 flex items-center gap-2"
              >
                {deleting === showDeleteConfirm && (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
