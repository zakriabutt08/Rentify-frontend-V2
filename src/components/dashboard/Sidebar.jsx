import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building, 
  Users, 
  FileText, 
  BarChart3, 
  Settings, 
  LogOut,
  Menu,
  X,
  Heart,
  MessageSquare,
  Wallet,
  Tag
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar({ role, isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const basePath = role === 'admin' ? '/admin-dashboard' : '/user-dashboard';

  const adminLinks = [
    { name: 'Overview', path: basePath, icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'All Properties', path: `${basePath}/properties`, icon: <Building className="w-5 h-5" /> },
    { name: 'Users', path: `${basePath}/users`, icon: <Users className="w-5 h-5" /> },
    { name: 'Agreements', path: `${basePath}/agreements`, icon: <FileText className="w-5 h-5" /> },
    { name: 'Accounting', path: `${basePath}/accounting`, icon: <Wallet className="w-5 h-5" /> },
    { name: 'Analytics', path: `${basePath}/analytics`, icon: <BarChart3 className="w-5 h-5" /> },
  ];

  const userLinks = [
    { name: 'Overview', path: basePath, icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Browse Properties', path: `${basePath}/properties`, icon: <Building className="w-5 h-5" /> },
    { name: 'Saved Properties', path: `${basePath}/saved`, icon: <Heart className="w-5 h-5" /> },
    { name: 'My Agreements', path: `${basePath}/agreements`, icon: <FileText className="w-5 h-5" /> },
    { name: 'Messages', path: `${basePath}/messages`, icon: <MessageSquare className="w-5 h-5" /> },
  ];

  const links = role === 'admin' ? adminLinks : userLinks;

  const settingsPath = `${basePath}/settings`;
  const isSettingsActive = location.pathname.startsWith(settingsPath);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar sidebar */}
      <aside 
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
              R
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              Rentify
            </span>
          </Link>
          <button 
            className="lg:hidden text-slate-500 hover:text-slate-700"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Role Badge */}
        <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
              <img 
                src={role === 'admin' ? "https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" : "https://ui-avatars.com/api/?name=John+Doe&background=10B981&color=fff"} 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900 line-clamp-1">
                {role === 'admin' ? 'System Admin' : 'John Doe'}
              </span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full mt-1 w-max ${
                role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'
              }`}>
                {role.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 hide-scrollbar">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className={`mr-3 ${isActive ? 'text-primary-600' : 'text-slate-400'}`}>
                  {link.icon}
                </div>
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Sidebar Footer (Settings / Logout) */}
        <div className="p-4 border-t border-slate-100 space-y-1">
          <Link
            to={settingsPath}
            onClick={() => setIsOpen(false)}
            className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              isSettingsActive
                ? 'bg-primary-50 text-primary-700' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Settings className={`w-5 h-5 mr-3 ${isSettingsActive ? 'text-primary-600' : 'text-slate-400'}`} />
            Settings
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3 text-red-500" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
