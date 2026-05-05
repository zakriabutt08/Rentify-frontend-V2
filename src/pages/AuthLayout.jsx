import { Link } from 'react-router-dom';

export default function AuthLayout({ children, title, subtitle, imageSrc }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left side - Image/Branding (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between bg-slate-900 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={imageSrc || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"} 
            alt="Beautiful Home" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
        </div>
        
        {/* Logo */}
        <div className="relative z-10 p-12">
          <Link to="/" className="flex items-center gap-2 max-w-max">
            <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              R
            </div>
            <span className="font-bold text-3xl tracking-tight text-white hover:text-slate-200 transition-colors">
              Rentify
            </span>
          </Link>
        </div>
        
        {/* Decorative Text */}
        <div className="relative z-10 p-12 mt-auto">
          <h2 className="text-4xl font-extrabold text-white mb-6">
            Find the perfect place to <span className="text-primary-400">call home.</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-md">
            Join thousands of users who have successfully found their dream rental or listed their properties on our secure platform.
          </p>
          
          <div className="mt-8 flex gap-3">
            <div className="w-12 h-1 bg-primary-500 rounded-full"></div>
            <div className="w-4 h-1 bg-slate-600 rounded-full"></div>
            <div className="w-4 h-1 bg-slate-600 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Right side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
        {/* Mobile Logo (Only visible on mobile) */}
        <div className="absolute top-8 left-6 sm:left-12 lg:hidden">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              R
            </div>
            <span className="font-bold text-2xl tracking-tight text-slate-900">
              Rentify
            </span>
          </Link>
        </div>

        <div className="w-full max-w-md">
          {/* Form Header */}
          <div className="mb-8 text-center lg:text-left mt-12 lg:mt-0">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{title}</h1>
            {subtitle && <p className="text-slate-500">{subtitle}</p>}
          </div>

          {/* Form Content */}
          <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
