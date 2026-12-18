import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bath,
  Bed,
  Check,
  ImageOff,
  Loader2,
  MapPin,
  Ruler,
} from 'lucide-react';
import { getProperty } from '../api/propertyService';
import { getImageUrl } from '../utils/imageUrl';

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCurrentRequest = true;

    getProperty(id)
      .then(({ data }) => {
        if (isCurrentRequest) setProperty(data);
      })
      .catch((err) => {
        console.error('Failed to load property details:', err);
        if (isCurrentRequest) setError('This property could not be found. It may have been removed.');
      })
      .finally(() => {
        if (isCurrentRequest) setLoading(false);
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center py-28">
        <Loader2 className="mb-3 h-9 w-9 animate-spin text-primary-600" />
        <p className="text-sm text-slate-500">Loading property...</p>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <ImageOff className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Property unavailable</h1>
          <p className="mt-2 text-slate-500">{error || 'This property could not be found.'}</p>
          <Link to="/properties" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-700">
            <ArrowLeft className="h-4 w-4" /> Browse properties
          </Link>
        </div>
      </div>
    );
  }

  const images = (property.images || [])
    .map((image) => getImageUrl(image.image))
    .filter(Boolean);
  const category = property.property_type_name || property.property_category_name;
  const isRent = property.rent_or_buy === 'rent';
  const facts = [
    ...(Number(property.bedroom) > 0 ? [{ label: 'Bedrooms', value: property.bedroom, Icon: Bed }] : []),
    ...(Number(property.washroom) > 0 ? [{ label: 'Bathrooms', value: property.washroom, Icon: Bath }] : []),
    ...(Number(property.area) > 0 ? [{ label: 'Area', value: `${Number(property.area).toLocaleString()} sqft`, Icon: Ruler }] : []),
  ];
  const factsGridColumns = facts.length === 3 ? 'sm:grid-cols-3' : facts.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-1';

  return (
    <div className="flex-1 bg-[#f6f8fb] pb-16 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <Link to="/properties" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-primary-200 hover:text-primary-700">
            <ArrowLeft className="h-4 w-4" /> All properties
          </Link>
          <span className="hidden text-sm text-slate-400 sm:block">Property ID: {property.id}</span>
        </div>

        {/* Photo gallery */}
        <section className="relative overflow-hidden rounded-[1.75rem] bg-slate-200 shadow-sm">
          {images.length ? (
            <div className="grid h-[300px] grid-cols-1 gap-2 sm:h-[400px] md:grid-cols-5">
              <div className="relative min-h-0 overflow-hidden md:col-span-3">
                <img src={images[0]} alt={property.title} className="h-full w-full object-cover transition duration-700 hover:scale-[1.02]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 flex flex-wrap gap-2 sm:bottom-7 sm:left-7">
                  <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold capitalize text-slate-800 shadow-sm">For {property.rent_or_buy || '—'}</span>
                  {category && <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-sm">{category}</span>}
                </div>
              </div>
              <div className="hidden min-h-0 grid-rows-2 gap-2 md:col-span-2 md:grid">
                {[images[1], images[2]].map((src, index) => (
                  <div key={src || `empty-${index}`} className="relative min-h-0 overflow-hidden bg-slate-100">
                    {src ? <img src={src} alt={`${property.title} ${index + 2}`} className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]" /> : <div className="flex h-full items-center justify-center text-slate-300"><ImageOff className="h-8 w-8" /></div>}
                    {index === 1 && images.length > 3 && <span className="absolute bottom-4 right-4 rounded-lg bg-slate-950/75 px-3 py-2 text-xs font-semibold text-white">+{images.length - 3} photos</span>}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex h-[300px] flex-col items-center justify-center gap-3 text-slate-400 sm:h-[400px]">
              <ImageOff className="h-12 w-12" />
              <span className="text-sm font-medium">No photos available</span>
            </div>
          )}
        </section>

        <div className="mt-7 grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Main details */}
          <main className="min-w-0">
            <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold capitalize text-emerald-700"><Check className="h-3.5 w-3.5" />{property.status || 'Available'}</span>
                {category && <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{category}</span>}
              </div>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">{property.title}</h1>
              <p className="mt-3 flex items-center gap-2 text-slate-500"><MapPin className="h-4 w-4 flex-shrink-0 text-primary-600" />{property.address || property.city || 'Location not provided'}</p>

              {facts.length > 0 && (
                <div className={`mt-7 grid grid-cols-1 gap-3 ${factsGridColumns}`}>
                  {facts.map(({ label, value, Icon }) => (
                    <div key={label} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary-600 shadow-sm"><Icon className="h-5 w-5" /></span>
                      <span><span className="block text-xs font-medium text-slate-500">{label}</span><span className="mt-0.5 block text-sm font-bold text-slate-900">{value}</span></span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="mt-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-slate-900">About this property</h2>
              <p className="mt-4 whitespace-pre-line text-[15px] leading-7 text-slate-600">{property.description || 'The owner has not added a description for this property yet.'}</p>
            </section>

            <section className="mt-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-slate-900">Location</h2>
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white text-primary-600 shadow-sm"><MapPin className="h-5 w-5" /></span>
                <div><p className="font-semibold text-slate-800">{property.address || 'Address not provided'}</p><p className="mt-1 text-sm text-slate-500">{property.city || 'City not provided'}</p></div>
              </div>
            </section>
          </main>

          {/* Price summary */}
          <aside className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <div className="bg-slate-900 px-6 py-5 text-white">
                <p className="text-sm font-medium text-slate-300">{isRent ? 'Monthly rent' : 'Asking price'}</p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight">{formatPrice(property.price)}{isRent && <span className="ml-1 text-sm font-medium text-slate-300">/ month</span>}</p>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between text-sm"><span className="text-slate-500">Listing type</span><span className="font-semibold capitalize text-slate-800">{property.rent_or_buy || '—'}</span></div>
                {category && <div className="flex items-center justify-between text-sm"><span className="text-slate-500">Category</span><span className="font-semibold text-slate-800">{category}</span></div>}
                <div className="flex items-center justify-between text-sm"><span className="text-slate-500">Status</span><span className="font-semibold capitalize text-emerald-700">{property.status || 'Available'}</span></div>
                <div className="border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">Review the property details and location before arranging a visit.</div>
                <Link to="/properties" className="flex w-full items-center justify-center rounded-xl bg-primary-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-primary-700">Browse more properties</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
