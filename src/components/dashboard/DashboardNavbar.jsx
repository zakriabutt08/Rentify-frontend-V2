import { Bell, Search, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getImageUrl } from '../../utils/imageUrl';

export default function DashboardNavbar({ role, setIsSidebarOpen }) {
  const { user } = useAuth();

  const avatarUrl = user?.avatar
    ? getImageUrl(user.avatar)
    : (role === 'admin'
      ? "https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff"
      : "https://ui-avatars.com/api/?name=John+Doe&background=10B981&color=fff");

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-30">
      
      {/* Mobile Menu Toggle & Title */}
      <div className="flex items-center gap-4">
        <button 
          className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 hidden sm:block">Dashboard</h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 lg:gap-6">
        
        {/* Search Bar */}
        <div className="hidden md:flex relative max-w-md w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search everything..."
            className="block w-64 pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 border-l border-slate-200 pl-4 lg:pl-6">
          <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
            <img 
              src={avatarUrl} 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className={`text-2xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full leading-none flex-shrink-0 ${
            role === 'admin' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
          }`}>
            {role}
          </span>
        </div>

      </div>
    </header>
  );
}
