import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Search, 
  Trash2, 
  ShieldAlert, 
  ShieldCheck, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  ChevronDown,
  FileText
} from 'lucide-react';
import { authService } from '../../api/authService';
import { useAuth } from '../../context/AuthContext';
import { getImageUrl } from '../../utils/imageUrl';

export default function UsersList() {
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all'); // all, admin, user

  const [updatingUserId, setUpdatingUserId] = useState(null);
  const [deletingUserId, setDeletingUserId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await authService.getUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load users:", err);
      setError("Failed to load users list. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleRole = async (user) => {
    try {
      setUpdatingUserId(user.id);
      setError(null);
      setSuccess(null);

      // Prevent changing your own role
      if (user.id === currentUser?.id) {
        setError("You cannot change your own admin role.");
        return;
      }

      await authService.updateUserRole(user.id, {
        is_admin: !user.is_admin
      });

      // Update state
      setUsers(prev => prev.map(u => u.id === user.id ? { ...u, is_admin: !u.is_admin } : u));
      setSuccess(`Successfully updated role for ${user.name || user.email}`);
    } catch (err) {
      console.error("Failed to update user role:", err);
      setError(err.response?.data?.error || "Failed to update user role.");
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      setDeletingUserId(userId);
      setError(null);
      setSuccess(null);

      await authService.deleteUser(userId);
      setUsers(prev => prev.filter(u => u.id !== userId));
      setSuccess("User deleted successfully!");
      setShowDeleteConfirm(null);
    } catch (err) {
      console.error("Failed to delete user:", err);
      setError(err.response?.data?.error || "Failed to delete user account.");
    } finally {
      setDeletingUserId(null);
    }
  };

  // Filtered list
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      // Role filter
      if (roleFilter === 'admin' && !u.is_admin) return false;
      if (roleFilter === 'user' && u.is_admin) return false;

      // Search Query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const nameMatch = (u.name || '').toLowerCase().includes(query);
        const emailMatch = (u.email || '').toLowerCase().includes(query);
        return nameMatch || emailMatch;
      }

      return true;
    });
  }, [users, roleFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header Area */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Manage Users</h2>
        <p className="text-slate-500 mt-1">View, change roles, and manage registered users in the platform.</p>
      </div>

      {/* Status Messages */}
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

      {/* Search and Filters Toolbar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-sm text-slate-500 font-medium whitespace-nowrap">Filter by Role:</span>
          <div className="relative w-full sm:w-auto">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-medium text-sm w-full sm:w-40 cursor-pointer"
            >
              <option value="all">All Roles</option>
              <option value="admin">Administrators</option>
              <option value="user">Standard Users</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <Loader2 className="w-8 h-8 animate-spin text-primary-600 mb-3" />
          <p className="text-sm text-slate-500">Loading registered users...</p>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">No users found</h3>
          <p className="text-slate-500 max-w-sm text-sm">
            {searchQuery || roleFilter !== 'all' 
              ? "No results match your search query or role filters."
              : "No users are registered on the platform yet."}
          </p>
        </div>
      ) : (
        /* Users Table */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/75 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-6 py-4">User Information</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4">Role / Access</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredUsers.map((u) => {
                  const isSelf = u.id === currentUser?.id;
                  const avatarUrl = u.avatar 
                    ? getImageUrl(u.avatar) 
                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name || 'User')}&background=${u.is_admin ? '0D8ABC' : '10B981'}&color=fff`;

                  return (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Name / Info */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-200">
                            <img 
                              src={avatarUrl} 
                              alt="Avatar" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 flex items-center gap-1.5">
                              {u.name || "No name set"}
                              {isSelf && (
                                <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 text-3xs font-extrabold rounded-md uppercase">
                                  You
                                </span>
                              )}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4 text-slate-600 font-medium">
                        {u.email}
                      </td>

                      {/* Role & Toggle */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            u.is_admin 
                              ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' 
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          }`}>
                            {u.is_admin ? 'Admin' : 'User'}
                          </span>

                          {!isSelf && (
                            <button
                              onClick={() => handleToggleRole(u)}
                              disabled={updatingUserId === u.id}
                              className="text-xs font-bold text-primary-600 hover:text-primary-700 hover:underline flex items-center gap-1 disabled:opacity-50"
                            >
                              {updatingUserId === u.id ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : u.is_admin ? (
                                <>
                                  <ShieldAlert className="w-3.5 h-3.5" />
                                  Make User
                                </>
                              ) : (
                                <>
                                  <ShieldCheck className="w-3.5 h-3.5" />
                                  Make Admin
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => navigate(`/admin-dashboard/agreements?user_id=${u.id}&name=${encodeURIComponent(u.name || u.email)}`)}
                          className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors inline-flex mr-1.5"
                          title="View Agreements"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                        {!isSelf && (
                          <button
                            onClick={() => setShowDeleteConfirm(u.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors inline-flex"
                            title="Delete User"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full mx-4 p-6 border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Delete User Account</h3>
                <p className="text-sm text-slate-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Are you sure you want to permanently delete this user account? The user will immediately lose access to the platform.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteUser(showDeleteConfirm)}
                disabled={deletingUserId === showDeleteConfirm}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors disabled:opacity-70 flex items-center gap-2"
              >
                {deletingUserId === showDeleteConfirm && (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
