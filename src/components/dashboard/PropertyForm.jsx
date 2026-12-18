import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Upload,
  X,
  MapPin,
  DollarSign,
  Home,
  CheckCircle2,
  Loader2,
  Trash2,
  AlertCircle,
  ArrowLeft,
  Tag,
  SlidersHorizontal,
} from 'lucide-react';
import Input from '../ui/Input';
import {
  createProperty,
  getProperty,
  updateProperty,
  deletePropertyImage,
  getPropertyCategories,
  getTypesForCategory,
} from '../../api/propertyService';
import { getImageUrl } from '../../utils/imageUrl';

export default function PropertyForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // if present, we're editing
  const isEditMode = Boolean(id);
  const fileInputRef = useRef(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    rent_or_buy: 'rent',
    address: '',
    city: 'Sialkot',
    status: 'active',
    property_category: '',
    property_type: '',
    bedroom: '',
    washroom: '',
    area: '',
  });

  // Categories & Types
  const [categories, setCategories] = useState([]);
  const [types, setTypes] = useState([]);
  const [typesLoading, setTypesLoading] = useState(false);

  // New images to upload (File objects)
  const [newImages, setNewImages] = useState([]);
  const [newImagePreviews, setNewImagePreviews] = useState([]);

  // Existing images (from backend, for edit mode)
  const [existingImages, setExistingImages] = useState([]);
  const [deletingImage, setDeletingImage] = useState(null);

  // Load categories on mount
  useEffect(() => {
    loadCategories();
  }, []);

  // Load types when category changes
  useEffect(() => {
    if (formData.property_category) {
      loadTypesForCategory(formData.property_category);
    } else {
      setTypes([]);
    }
  }, [formData.property_category]);

  // Load property data when editing
  useEffect(() => {
    if (isEditMode) {
      loadProperty();
    }
  }, [id]);

  const loadCategories = async () => {
    try {
      const res = await getPropertyCategories();
      // Response could be paginated { results: [...] } or a plain array
      const data = res.data;
      setCategories(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  const loadTypesForCategory = async (categoryId) => {
    try {
      setTypesLoading(true);
      const res = await getTypesForCategory(categoryId);
      const data = res.data;
      setTypes(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error('Failed to load types:', err);
      setTypes([]);
    } finally {
      setTypesLoading(false);
    }
  };

  const loadProperty = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await getProperty(id);
      const property = res.data;

      setFormData({
        title: property.title || '',
        description: property.description || '',
        price: property.price || '',
        rent_or_buy: property.rent_or_buy || 'rent',
        address: property.address || '',
        city: property.city || 'Sialkot',
        status: property.status || 'active',
        property_category: property.property_category || '',
        property_type: property.property_type || '',
        bedroom: property.bedroom !== null && property.bedroom !== undefined ? property.bedroom.toString() : '',
        washroom: property.washroom !== null && property.washroom !== undefined ? property.washroom.toString() : '',
        area: property.area !== null && property.area !== undefined ? property.area.toString() : '',
      });

      setExistingImages(property.images || []);
    } catch (err) {
      console.error('Failed to load property:', err);
      setError('Failed to load property details. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      // Reset property_type when category changes
      if (field === 'property_category') {
        updated.property_type = '';
      }
      return updated;
    });
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setNewImages((prev) => [...prev, ...files]);

    // Generate previews
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewImagePreviews((prev) => [
          ...prev,
          { name: file.name, url: event.target.result },
        ]);
      };
      reader.readAsDataURL(file);
    });

    // Reset file input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeNewImage = (index) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
    setNewImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDeleteExistingImage = async (imageId) => {
    try {
      setDeletingImage(imageId);
      await deletePropertyImage(id, imageId);
      setExistingImages((prev) => prev.filter((img) => img.id !== imageId));
    } catch (err) {
      console.error('Failed to delete image:', err);
      alert('Failed to delete image. Please try again.');
    } finally {
      setDeletingImage(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = new FormData();
      payload.append('title', formData.title);
      payload.append('description', formData.description);
      payload.append('price', formData.price);
      payload.append('rent_or_buy', formData.rent_or_buy);
      payload.append('city', formData.city);
      payload.append('address', formData.address);
      payload.append('status', formData.status);

      if (formData.property_category) {
        payload.append('property_category', formData.property_category);
      }
      if (formData.property_type) {
        payload.append('property_type', formData.property_type);
      }
      if (formData.bedroom) {
        payload.append('bedroom', formData.bedroom);
      }
      if (formData.washroom) {
        payload.append('washroom', formData.washroom);
      }
      if (formData.area) {
        payload.append('area', formData.area);
      }

      // Attach new images
      newImages.forEach((file) => {
        payload.append('uploaded_images', file);
      });

      if (isEditMode) {
        await updateProperty(id, payload);
        setSuccess('Property updated successfully!');
      } else {
        await createProperty(payload);
        setSuccess('Property created successfully!');
      }

      setIsSubmitting(false);

      // After editing, leave navigation to the user so the success message remains visible.
      if (!isEditMode) {
        setTimeout(() => {
          navigate(-1);
        }, 2500);
      }
    } catch (err) {
      console.error('Failed to save property:', err);
      const detail =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        (typeof err.response?.data === 'object'
          ? Object.entries(err.response.data)
              .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(', ') : val}`)
              .join(' | ')
          : 'Something went wrong. Please try again.');
      setError(detail);
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600 mb-3" />
        <p className="text-sm text-slate-500">Loading property...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {isEditMode ? 'Edit Property' : 'Add New Property'}
            </h2>
            <p className="text-slate-500 mt-1">
              {isEditMode
                ? 'Update the property details below.'
                : 'Fill in the details below to list a new property on the platform.'}
            </p>
          </div>
        </div>
      </div>

      {/* Status Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3 text-emerald-700">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{success}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
      >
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
              onChange={(e) => handleChange('title', e.target.value)}
              required
            />

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Description
              </label>
              <textarea
                rows="4"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all resize-none"
                placeholder="Describe the property, its amenities, and nearby public transport..."
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Purpose */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Purpose
                </label>
                <div className="grid grid-cols-2 gap-3 h-11">
                  <button
                    type="button"
                    onClick={() => handleChange('rent_or_buy', 'rent')}
                    className={`rounded-lg font-medium transition-colors ${
                      formData.rent_or_buy === 'rent'
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    For Rent
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChange('rent_or_buy', 'buy')}
                    className={`rounded-lg font-medium transition-colors ${
                      formData.rent_or_buy === 'buy'
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    For Sale
                  </button>
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Status
                </label>
                <select
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <option value="active">Active</option>
                  <option value="inactive">On Hold / Inactive</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Category & Type Section */}
        <div className="p-6 sm:p-8 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Tag className="w-5 h-5 text-violet-600" />
            Category & Type
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category Dropdown */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Property Category
              </label>
              <select
                className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                value={formData.property_category}
                onChange={(e) => handleChange('property_category', e.target.value)}
              >
                <option value="">— Select Category —</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Dropdown (dependent on category) */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Property Type
              </label>
              <div className="relative">
                <select
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  value={formData.property_type}
                  onChange={(e) => handleChange('property_type', e.target.value)}
                  disabled={!formData.property_category || typesLoading}
                >
                  <option value="">
                    {!formData.property_category
                      ? '— Select category first —'
                      : typesLoading
                      ? 'Loading types...'
                      : types.length === 0
                      ? '— No types available —'
                      : '— Select Type —'}
                  </option>
                  {types.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                {typesLoading && (
                  <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-slate-400" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Specifications & Measurements Section */}
        <div className="p-6 sm:p-8 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-indigo-600" />
            Specifications & Measurements
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              label="Bedrooms"
              type="number"
              min="0"
              placeholder="e.g. 3"
              value={formData.bedroom}
              onChange={(e) => handleChange('bedroom', e.target.value)}
            />

            <Input
              label="Washrooms"
              type="number"
              min="0"
              placeholder="e.g. 2"
              value={formData.washroom}
              onChange={(e) => handleChange('washroom', e.target.value)}
            />

            <Input
              label="Area (sqft)"
              type="number"
              min="0"
              placeholder="e.g. 1500"
              value={formData.area}
              onChange={(e) => handleChange('area', e.target.value)}
            />
          </div>
        </div>

        {/* Pricing & Location Section */}
        <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            Pricing & Location
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              label={`Price ${formData.rent_or_buy === 'rent' ? '(per month)' : ''}`}
              type="number"
              placeholder="5000"
              value={formData.price}
              onChange={(e) => handleChange('price', e.target.value)}
              required
            />

            <Input
              label="City"
              placeholder="e.g. Sialkot"
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              required
            />

            <Input
              label="Address"
              placeholder="123 Main St, New York, NY"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              required
            />
          </div>
        </div>

        {/* Media Upload Section */}
        <div className="p-6 sm:p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Upload className="w-5 h-5 text-blue-600" />
            Media & Images
          </h3>

          {/* Existing Images (Edit mode) */}
          {isEditMode && existingImages.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-slate-700 mb-3">
                Current Images
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {existingImages.map((img) => (
                  <div
                    key={img.id}
                    className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-video"
                  >
                    <img
                      src={getImageUrl(img.image)}
                      alt="Property"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteExistingImage(img.id)}
                      disabled={deletingImage === img.id}
                      className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                    >
                      {deletingImage === img.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New Image Previews */}
          {newImagePreviews.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-slate-700 mb-3">
                New Images to Upload
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {newImagePreviews.map((preview, index) => (
                  <div
                    key={index}
                    className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-video"
                  >
                    <img
                      src={preview.url}
                      alt={preview.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="absolute top-2 right-2 p-1.5 bg-slate-900/80 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload dropzone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 rounded-2xl p-8 hover:border-primary-500 transition-colors bg-slate-50 flex flex-col items-center justify-center text-center cursor-pointer group"
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />
            <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:bg-primary-50 transition-colors">
              <Upload className="w-8 h-8 text-slate-400 group-hover:text-primary-600" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">
              Click to upload images
            </h4>
            <p className="text-xs text-slate-500 max-w-xs">
              PNG, JPG, or WEBP. You can select multiple images. First image will
              be the cover.
            </p>
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || Boolean(success)}
            className="px-8 py-2.5 rounded-xl font-bold text-white bg-primary-600 hover:bg-primary-700 shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[160px]"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                {success ? (isEditMode ? 'Updated' : 'Published') : isEditMode ? 'Update Property' : 'Publish Listing'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
