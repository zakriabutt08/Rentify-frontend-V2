import { useState } from 'react';
import { Camera, Mail, User, Shield, Key, Bell } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';
import Input from '../ui/Input';

export default function Profile({ role }) {
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({
    firstName: role === 'admin' ? 'System' : 'John',
    lastName: role === 'admin' ? 'Admin' : 'Doe',
    email: role === 'admin' ? 'admin@rentify.com' : 'john.doe@example.com',
    phone: '+1 (555) 123-4567'
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Profile Settings</h2>
        <p className="text-slate-500 mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Settings Tabs */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <DashboardCard className="!p-2">
            <nav className="space-y-1">
              <button 
                onClick={() => setActiveTab('general')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === 'general' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <User className={`w-5 h-5 ${activeTab === 'general' ? 'text-primary-600' : 'text-slate-400'}`} />
                General Info
              </button>
              <button 
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === 'security' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Shield className={`w-5 h-5 ${activeTab === 'security' ? 'text-primary-600' : 'text-slate-400'}`} />
                Security
              </button>
              <button 
                onClick={() => setActiveTab('notifications')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === 'notifications' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Bell className={`w-5 h-5 ${activeTab === 'notifications' ? 'text-primary-600' : 'text-slate-400'}`} />
                Notifications
              </button>
            </nav>
          </DashboardCard>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'general' && (
            <DashboardCard title="General Information" className="col-span-1">
              
              {/* Avatar Upload */}
              <div className="flex items-center gap-6 mb-8 mt-2">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden border-4 border-white shadow-md">
                    <img 
                      src={role === 'admin' ? "https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff&size=200" : "https://ui-avatars.com/api/?name=John+Doe&background=10B981&color=fff&size=200"} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full border border-slate-200 shadow-sm flex items-center justify-center text-slate-500 hover:text-primary-600 hover:border-primary-200 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Profile Picture</h3>
                  <p className="text-sm text-slate-500 mt-1">PNG, JPEG under 5MB</p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                />
                <Input 
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                />
                <div className="relative">
                  <Input 
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="pl-10"
                    disabled
                  />
                  <Mail className="absolute left-3.5 top-[38px] w-4 h-4 text-slate-400" />
                </div>
                <Input 
                  label="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div className="mt-8 flex justify-end">
                <button className="px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 shadow-sm transition-all">
                  Save Changes
                </button>
              </div>

            </DashboardCard>
          )}

          {activeTab === 'security' && (
            <DashboardCard title="Security Settings">
              <div className="space-y-6 max-w-md mt-2">
                <div className="relative">
                  <Input 
                    label="Current Password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-10"
                  />
                  <Key className="absolute left-3.5 top-[38px] w-4 h-4 text-slate-400" />
                </div>
                
                <div className="relative border-t border-slate-100 pt-6">
                  <Input 
                    label="New Password"
                    type="password"
                    placeholder="••••••••"
                  />
                </div>
                <div className="relative">
                  <Input 
                    label="Confirm New Password"
                    type="password"
                    placeholder="••••••••"
                  />
                </div>

                <div className="pt-2">
                  <button className="w-full py-2.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 shadow-sm transition-all">
                    Update Password
                  </button>
                </div>
              </div>
            </DashboardCard>
          )}

          {activeTab === 'notifications' && (
            <DashboardCard title="Notification Preferences">
              <div className="space-y-6 mt-2">
                {[
                  { title: "New Messages", desc: "Get notified when someone sends you a message" },
                  { title: "Agreement Updates", desc: "Receive alerts about contract statuses and signatures" },
                  { title: "Platform Updates", desc: "News, product updates, and features" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start justify-between pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                    </div>
                    {/* Mock Toggle Switch */}
                    <div className="w-11 h-6 bg-primary-600 rounded-full relative cursor-pointer flex-shrink-0 flex items-center select-none">
                      <div className="absolute right-1 w-4 h-4 rounded-full bg-white shadow-sm"></div>
                    </div>
                  </div>
                ))}

                <div className="mt-8 flex justify-end">
                  <button className="px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 shadow-sm transition-all">
                    Save Preferences
                  </button>
                </div>
              </div>
            </DashboardCard>
          )}
        </div>
      </div>
    </div>
  );
}
