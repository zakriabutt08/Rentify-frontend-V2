import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ requireAdmin = false }) {
  const { user, isLoading } = useAuth();
  const token = localStorage.getItem('access');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!token) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && user) {
    // If admin is required and user is not admin
    if (!user.is_admin) {
      return <Navigate to="/user-dashboard" replace />;
    }
  }

  // Authorized
  return <Outlet />;
}
