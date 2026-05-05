import { Users, Building, FileText, Activity, ArrowUpRight, Plus, MapPin, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardCard from '../ui/DashboardCard';

export default function DashboardOverview({ role }) {
  const basePath = role === 'admin' ? '/admin-dashboard' : '/user-dashboard';

  // Admin Mock Data
  const adminStats = [
    { title: 'Total Properties', value: '1,245', change: '+12.5%', icon: <Building className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { title: 'Total Users', value: '8,321', change: '+5.2%', icon: <Users className="w-6 h-6" />, color: 'bg-emerald-100 text-emerald-600' },
    { title: 'Active Agreements', value: '452', change: '+18.1%', icon: <FileText className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600' },
  ];

  // User Mock Data
  const userStats = [
    { title: 'Saved Properties', value: '12', change: '+2', icon: <Building className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { title: 'Active Agreements', value: '1', change: 'Current', icon: <FileText className="w-6 h-6" />, color: 'bg-emerald-100 text-emerald-600' },
    { title: 'Recent Views', value: '45', change: '+12 this week', icon: <Activity className="w-6 h-6" />, color: 'bg-amber-100 text-amber-600' },
  ];

  const stats = role === 'admin' ? adminStats : userStats;

  const recentActivity = [
    { id: 1, text: 'New property "Luxury Villa" added', time: '2 mins ago', type: 'property' },
    { id: 2, text: 'Agreement #4921 signed by John Doe', time: '1 hour ago', type: 'agreement' },
    { id: 3, text: 'New user registration: Sarah Smith', time: '3 hours ago', type: 'user' },
    { id: 4, text: 'Property "Downtown Apartment" rented', time: '5 hours ago', type: 'property' },
  ];

  const userActivity = [
    { id: 1, text: 'You saved "Modern Studio Apartment"', time: '2 hours ago', type: 'property' },
    { id: 2, text: 'Your agreement for "Suburban House" is active', time: '1 day ago', type: 'agreement' },
    { id: 3, text: 'You viewed 5 properties today', time: '1 day ago', type: 'activity' },
  ];

  const activities = role === 'admin' ? recentActivity : userActivity;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back, {role === 'admin' ? 'Admin' : 'John'}
          </h2>
          <p className="text-slate-500 mt-1">Here's what's happening with your account today.</p>
        </div>
        
        {/* Quick Actions */}
        {role === 'admin' ? (
          <Link 
            to={`${basePath}/properties/new`} 
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            Add Property
          </Link>
        ) : (
          <Link 
            to={`${basePath}/properties`} 
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
          >
            <ArrowUpRight className="w-5 h-5" />
            Browse Properties
          </Link>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <DashboardCard key={index} className="hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
                <div className="flex items-baseline gap-2">
                  <h4 className="text-3xl font-bold text-slate-900">{stat.value}</h4>
                  <span className="text-sm font-medium text-emerald-500">{stat.change}</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart / Content Area */}
        <DashboardCard title={role === 'admin' ? "Platform Growth" : "Featured For You"} className="lg:col-span-2">
          {role === 'admin' ? (
            <div className="h-72 w-full flex items-center justify-center bg-slate-50 rounded-lg border border-slate-100 border-dashed">
              <div className="text-center text-slate-400">
                <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p>Growth Chart Visualization (Mock)</p>
              </div>
            </div>
          ) : (
            <div className="h-72 flex flex-col items-center justify-center bg-slate-50 rounded-lg border border-slate-100 relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Featured" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 bg-primary-600 text-white text-xs font-bold rounded-full mb-3 inline-block">Recommended</span>
                <h3 className="text-2xl font-bold text-white mb-1">Cozy Suburban Villa</h3>
                <div className="flex items-center text-slate-300 mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">Austin, TX</span>
                </div>
                <Link to={`${basePath}/properties`} className="px-5 py-2.5 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-50 transition-colors inline-block text-sm">
                  View Details
                </Link>
              </div>
            </div>
          )}
        </DashboardCard>

        {/* Recent Activity */}
        <DashboardCard title="Recent Activity" className="lg:col-span-1">
          <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={activity.id} className="flex gap-4 relative">
                {/* Timeline Line */}
                {index !== activities.length - 1 && (
                  <div className="absolute left-4 top-8 bottom-[-24px] w-0.5 bg-slate-100"></div>
                )}
                
                <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0 z-10">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'property' ? 'bg-blue-500' :
                    activity.type === 'agreement' ? 'bg-emerald-500' : 'bg-purple-500'
                  }`}></div>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-slate-800">{activity.text}</p>
                  <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors">
            View All Activity
          </button>
        </DashboardCard>

      </div>
    </div>
  );
}
