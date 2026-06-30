import { useState, useEffect } from 'react';
import { Camera, Mail, User, Shield, Key, Bell, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';
import Input from '../ui/Input';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../api/authService';
import { getImageUrl } from '../../utils/imageUrl';

export default function Profile({ role }) {
  const { user, setUser } = useAuth();
  const [activeTab, setActiveTab] = useState('general');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // General profile form data state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  // Password change state
  const [securityData, setSecurityData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Populate general info on mount or user change
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
      });
    }
  }, [user]);

  // Clear messages when tab changes
  useEffect(() => {
    setError('');
    setSuccess('');
  }, [activeTab]);

  // Handle General Info Submit (Name change)
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name.trim()) {
      setError('Name field cannot be empty.');
      return;
    }

    try {
      setIsLoading(true);
      const postData = new FormData();
      postData.append('name', formData.name);

      const updatedUser = await authService.updateProfile(postData);
      setUser(updatedUser);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      console.error('Failed to update profile:', err);
      setError(err.response?.data?.error || 'Failed to update profile details.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Avatar Image Upload
  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setSuccess('');

    try {
      setIsLoading(true);
      const postData = new FormData();
      postData.append('name', formData.name);
      postData.append('avatar', file);

      const updatedUser = await authService.updateProfile(postData);
      setUser(updatedUser);
      setSuccess('Profile avatar updated successfully!');
    } catch (err) {
      console.error('Failed to upload avatar:', err);
      setError(err.response?.data?.error || 'Failed to upload profile image.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Password Update Submit
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const { oldPassword, newPassword, confirmPassword } = securityData;

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('Please fill in all password fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation password do not match.');
      return;
    }

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }

    try {
      setIsLoading(true);
      await authService.changePassword({
        old_password: oldPassword,
        new_password: newPassword,
        new_password_confirmation: confirmPassword,
      });

      setSuccess('Password updated successfully!');
      // Clear security inputs
      setSecurityData({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (err) {
      console.error('Failed to change password:', err);
      setError(err.response?.data?.error || 'Failed to update password. Verify your current password.');
    } finally {
      setIsLoading(false);
    }
  };

  const avatarUrl = user?.avatar
    ? getImageUrl(user.avatar)
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=${role === 'admin' ? '0D8ABC' : '10B981'}&color=fff&size=200`;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Profile Settings</h2>
        <p className="text-slate-500 mt-1">Manage your account settings and preferences.</p>
      </div>

      {/* Global Status Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-red-700 animate-fade-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3 text-emerald-700 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{success}</p>
        </div>
      )}

      {isLoading && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-2.5 text-blue-700 animate-pulse">
          <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" />
          <p className="text-sm font-medium">Processing request...</p>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Settings Tabs */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <DashboardCard className="!p-2">
            <nav className="space-y-1">
              <button 
                onClick={() => setActiveTab('general')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === 'general' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <User className={`w-5 h-5 ${activeTab === 'general' ? 'text-primary-600' : 'text-slate-400'}`} />
                General Info
              </button>
              <button 
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === 'security' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Shield className={`w-5 h-5 ${activeTab === 'security' ? 'text-primary-600' : 'text-slate-400'}`} />
                Security
              </button>
              <button 
                onClick={() => setActiveTab('notifications')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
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
            <form onSubmit={handleSaveProfile}>
              <DashboardCard title="General Information" className="col-span-1">
                
                {/* Avatar Upload */}
                <div className="flex items-center gap-6 mb-8 mt-2">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden border-4 border-white shadow-md flex-shrink-0">
                      <img 
                        src={avatarUrl} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <label className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full border border-slate-200 shadow-sm flex items-center justify-center text-slate-500 hover:text-primary-600 hover:border-primary-200 transition-colors cursor-pointer">
                      <Camera className="w-4 h-4" />
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={handleAvatarChange}
                        disabled={isLoading}
                      />
                    </label>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Profile Picture</h3>
                    <p className="text-sm text-slate-500 mt-1">PNG, JPEG under 5MB</p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input 
                    label="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    disabled={isLoading}
                  />
                  <div className="relative">
                    <Input 
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      className="pl-10"
                      disabled
                    />
                    <Mail className="absolute left-3.5 top-[38px] w-4 h-4 text-slate-400" />
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button 
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                  >
                    Save Changes
                  </button>
                </div>

              </DashboardCard>
            </form>
          )}

          {activeTab === 'security' && (
            <form onSubmit={handleUpdatePassword}>
              <DashboardCard title="Security Settings">
                <div className="space-y-6 max-w-md mt-2">
                  <div className="relative">
                    <Input 
                      label="Current Password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-10"
                      value={securityData.oldPassword}
                      onChange={(e) => setSecurityData({ ...securityData, oldPassword: e.target.value })}
                      required
                      disabled={isLoading}
                    />
                    <Key className="absolute left-3.5 top-[38px] w-4 h-4 text-slate-400" />
                  </div>
                  
                  <div className="relative border-t border-slate-100 pt-6">
                    <Input 
                      label="New Password"
                      type="password"
                      placeholder="••••••••"
                      value={securityData.newPassword}
                      onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="relative">
                    <Input 
                      label="Confirm New Password"
                      type="password"
                      placeholder="••••••••"
                      value={securityData.confirmPassword}
                      onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-2.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                    >
                      Update Password
                    </button>
                  </div>
                </div>
              </DashboardCard>
            </form>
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
                  <button className="px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 shadow-sm transition-all cursor-pointer">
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
