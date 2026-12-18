import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import FeaturedProperties from './components/FeaturedProperties';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import PropertiesPage from './components/PropertiesPage';
import PropertyDetails from './components/PropertyDetails';

// Auth Components
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyOTP from './pages/VerifyOTP';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

// Auth & Routing
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

// Dashboard Components
import DashboardLayout from './components/dashboard/DashboardLayout';
import DashboardOverview from './components/dashboard/DashboardOverview';
import PropertiesList from './components/dashboard/PropertiesList';
import PropertyForm from './components/dashboard/PropertyForm';
import Agreements from './components/dashboard/Agreements';
import AgreementForm from './components/dashboard/agreements/AgreementForm';
import AgreementDetail from './components/dashboard/agreements/AgreementDetail';
import ChartOfAccounts from './components/dashboard/accounting/ChartOfAccounts';
import Messages from './components/dashboard/Messages';
import Profile from './components/dashboard/Profile';
import CategoriesTypes from './components/dashboard/CategoriesTypes';
import SettingsLayout from './components/dashboard/SettingsLayout';
import UsersList from './components/dashboard/UsersList';

function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <FeaturedProperties />
      <Testimonials />
    </>
  );
}

function AppRoutes() {
  const { user } = useAuth();
  const isAdmin = user?.is_admin || false;

  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
      </Route>
      
      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      
      {/* Dashboard Redirect */}
      <Route path="/dashboard" element={<Navigate to={isAdmin ? "/admin-dashboard" : "/user-dashboard"} replace />} />
      
      {/* Admin Dashboard Routes (Protected) */}
      <Route element={<ProtectedRoute requireAdmin={true} />}>
        <Route path="/admin-dashboard" element={<DashboardLayout role="admin" />}>
          <Route index element={<DashboardOverview role="admin" />} />
          <Route path="properties" element={<PropertiesList role="admin" />} />
          <Route path="properties/new" element={<PropertyForm />} />
          <Route path="properties/:id/edit" element={<PropertyForm />} />
          <Route path="users" element={<UsersList />} />
          <Route path="categories" element={<CategoriesTypes />} />
          <Route path="agreements" element={<Agreements role="admin" />} />
          <Route path="agreements/new" element={<AgreementForm />} />
          <Route path="agreements/:id" element={<AgreementDetail role="admin" />} />
          <Route path="accounting" element={<ChartOfAccounts />} />
          <Route path="messages" element={<Messages role="admin" />} />
          <Route path="settings" element={<SettingsLayout role="admin" />}>
            <Route index element={<Profile role="admin" />} />
            <Route path="categories" element={<CategoriesTypes />} />
          </Route>
        </Route>
      </Route>

      {/* User Dashboard Routes (Protected) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/user-dashboard" element={<DashboardLayout role="user" />}>
          <Route index element={<DashboardOverview role="user" />} />
          <Route path="properties" element={<PropertiesList role="user" />} />
          <Route path="properties/new" element={<PropertyForm />} />
          <Route path="properties/:id/edit" element={<PropertyForm />} />
          <Route path="agreements" element={<Agreements role="user" />} />
          <Route path="agreements/new" element={<AgreementForm />} />
          <Route path="agreements/:id" element={<AgreementDetail role="user" />} />
          <Route path="accounting" element={<ChartOfAccounts />} />
          <Route path="messages" element={<Messages role="user" />} />
          <Route path="settings" element={<SettingsLayout role="user" />}>
            <Route index element={<Profile role="user" />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
