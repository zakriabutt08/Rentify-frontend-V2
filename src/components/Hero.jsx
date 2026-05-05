import { Search, MapPin, Home } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background with modern gradient and pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900"></div>
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
          <div className="w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
          <div className="w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl"></div>
        </div>
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-400"></span>
              Over 10,000+ properties available
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Find Your Perfect <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-400">
                Rental Property
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Browse, list, and manage properties بسهولة. The most trusted platform to find your next home or manage your real estate portfolio.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-3.5 bg-white text-primary-900 hover:bg-slate-50 text-base font-semibold rounded-xl shadow-lg shadow-white/10 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                Browse Properties
              </button>
              <button className="px-8 py-3.5 bg-primary-600/20 hover:bg-primary-600/30 text-white border border-primary-500/30 text-base font-semibold rounded-xl backdrop-blur-md transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                <Home className="w-5 h-5" />
                List Your Property
              </button>
            </div>

            {/* Quick Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div>
                <div className="text-2xl font-bold text-white">15k+</div>
                <div className="text-sm text-slate-400 mt-1">Active Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">8k+</div>
                <div className="text-sm text-slate-400 mt-1">Properties</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">4.8</div>
                <div className="text-sm text-slate-400 mt-1">User Rating</div>
              </div>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl glass-effect border border-white/10 bg-white/5 p-2 backdrop-blur-sm transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Modern home exterior" 
                className="rounded-xl w-full h-[400px] lg:h-[500px] object-cover"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:bottom-8 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary-600 w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Modern Villa</div>
                  <div className="text-xs text-slate-500">Dubai Marina, UAE</div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-primary-600 font-bold">$4,500<span className="text-xs text-slate-500 font-normal">/mo</span></div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
