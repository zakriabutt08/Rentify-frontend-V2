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
  Tag,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar({ role, isOpen, setIsOpen, isCollapsed = false, setIsCollapsed }) {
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
        className={`fixed top-0 left-0 z-50 h-screen bg-white border-r border-slate-200 transition-all duration-300 ease-in-out lg:translate-x-0 ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className={`h-16 flex items-center border-b border-slate-100 transition-all duration-300 ${
          isCollapsed ? 'px-2 justify-center' : 'px-6 justify-between'
        }`}>
          {isCollapsed ? (
            <button 
              onClick={() => setIsCollapsed(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors flex-shrink-0"
              title="Expand Sidebar"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <>
              <Link to="/" className="flex items-center gap-2 flex-shrink-0">
                <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                  R
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900">
                  Rentify
                </span>
              </Link>
              <button 
                onClick={() => setIsCollapsed(true)}
                className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors flex-shrink-0 ml-auto"
                title="Collapse Sidebar"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </>
          )}
          
          <button 
            className="lg:hidden text-slate-500 hover:text-slate-700 flex-shrink-0"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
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
                title={isCollapsed ? link.name : undefined}
                className={`flex items-center py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isCollapsed ? 'px-0 justify-center' : 'px-3'
                } ${
                  isActive 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className={`${isCollapsed ? '' : 'mr-3'} ${isActive ? 'text-primary-600' : 'text-slate-400'} flex-shrink-0`}>
                  {link.icon}
                </div>
                {!isCollapsed && <span>{link.name}</span>}
              </Link>
            );
          })}
        </div>

        {/* Sidebar Footer (Settings / Logout) */}
        <div className="p-4 border-t border-slate-100 space-y-1">
          <Link
            to={settingsPath}
            onClick={() => setIsOpen(false)}
            title={isCollapsed ? "Settings" : undefined}
            className={`flex items-center py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
              isCollapsed ? 'px-0 justify-center' : 'px-3'
            } ${
              isSettingsActive
                ? 'bg-primary-50 text-primary-700' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Settings className={`w-5 h-5 ${isCollapsed ? '' : 'mr-3'} ${isSettingsActive ? 'text-primary-600' : 'text-slate-400'} flex-shrink-0`} />
            {!isCollapsed && <span>Settings</span>}
          </Link>
          <button
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : undefined}
            className={`w-full flex items-center py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all duration-300 ${
              isCollapsed ? 'px-0 justify-center' : 'px-3'
            }`}
          >
            <LogOut className={`w-5 h-5 ${isCollapsed ? '' : 'mr-3'} text-red-500 flex-shrink-0`} />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
