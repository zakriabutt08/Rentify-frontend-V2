import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { User, Tag, Settings } from 'lucide-react';

export default function SettingsLayout({ role }) {
  const location = useLocation();

  const tabs = [
    { name: 'Profile', path: '', icon: <User className="w-4 h-4" />, end: true },
    ...(role === 'admin'
      ? [{ name: 'Categories & Types', path: 'categories', icon: <Tag className="w-4 h-4" /> }]
      : []),
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Settings className="w-6 h-6 text-slate-400" />
          Settings
        </h2>
        <p className="text-slate-500 mt-1">
          Manage your account settings and preferences.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-slate-200">
        <nav className="flex gap-1 -mb-px">
          {tabs.map((tab) => {
            // Determine if this tab is active
            const basePath = role === 'admin' ? '/admin-dashboard/settings' : '/user-dashboard/settings';
            const fullPath = tab.path ? `${basePath}/${tab.path}` : basePath;
            const isActive = tab.end
              ? location.pathname === basePath || location.pathname === `${basePath}/`
              : location.pathname.startsWith(fullPath);

            return (
              <NavLink
                key={tab.name}
                to={tab.path || '.'}
                end={tab.end}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  isActive
                    ? 'border-primary-600 text-primary-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                {tab.icon}
                {tab.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        <Outlet />
      </div>
    </div>
  );
}
