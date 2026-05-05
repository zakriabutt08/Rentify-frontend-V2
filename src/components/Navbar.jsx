import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Info, Phone, Building, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSolid = isScrolled || location.pathname !== '/';

  const navLinks = [
    { path: '/', name: 'Home', icon: <Home className="w-4 h-4 mr-2" /> },
    { path: '/properties', name: 'Properties', icon: <Building className="w-4 h-4 mr-2" /> },
    { path: '/#about', name: 'About', icon: <Info className="w-4 h-4 mr-2" /> },
    { path: '/#contact', name: 'Contact', icon: <Phone className="w-4 h-4 mr-2" /> },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isSolid ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30">
                R
              </div>
              <span className={`font-bold text-2xl tracking-tight ${isSolid ? 'text-slate-900' : 'text-slate-900 lg:text-white'}`}>
                Rentify
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path || (link.path === '/' && location.pathname === '');
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                      isActive ? 'text-primary-600' : isSolid ? 'text-slate-600' : 'text-slate-600 lg:text-slate-100 lg:hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center space-x-4 border-l border-slate-200 lg:border-slate-400/30 pl-6">
              {user ? (
                <Link to="/dashboard" className="btn-primary flex items-center gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className={`text-sm font-medium transition-colors hover:text-primary-600 ${isSolid ? 'text-slate-600' : 'text-slate-600 lg:text-slate-100 lg:hover:text-white'}`}>
                    Login
                  </Link>
                  <Link to="/register" className={`${isSolid ? 'btn-primary' : 'btn-primary lg:bg-white lg:text-primary-600 lg:hover:bg-slate-50'}`}>
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${isSolid ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-600 hover:bg-slate-100 lg:text-white lg:hover:bg-white/10'}`}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-20 left-0 right-0 border-t border-slate-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center px-3 py-3 rounded-md text-base font-medium transition-colors hover:bg-primary-50 hover:text-primary-600 ${
                    isActive ? 'text-primary-600 bg-primary-50' : 'text-slate-700'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col space-y-3 px-3">
              {user ? (
                <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary w-full text-center flex items-center justify-center gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-2.5 text-center font-medium text-slate-700 hover:text-primary-600 border border-slate-200 rounded-lg">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary w-full text-center">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
