import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import Input from '../components/ui/Input';
import AuthLayout from './AuthLayout';
import { authService } from '../api/authService';

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (validate()) {
      setIsLoading(true);
      try {
        await authService.register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          password_confirmation: formData.confirmPassword
        });
        
        // Pass email to verify OTP page
        navigate('/verify-otp', { state: { email: formData.email } });
      } catch (err) {
        let errorMsg = 'Registration failed. Please try again.';
        if (err.response?.data) {
          if (err.response.data.detail) {
            errorMsg = err.response.data.detail;
          } else if (typeof err.response.data === 'object') {
            const msgs = Object.values(err.response.data).flat();
            if (msgs.length > 0) {
              errorMsg = typeof msgs[0] === 'string' ? msgs[0] : JSON.stringify(msgs[0]);
            }
          }
        }
        setApiError(typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg));
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <AuthLayout 
      title="Create an account" 
      subtitle="Start your real estate journey today."
      imageSrc="https://images.unsplash.com/photo-1613490901264-fa090b83e604?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {apiError && (
          <div className="p-3 rounded-lg bg-red-50 text-red-600 border border-red-200 text-sm font-medium mb-4">
            {apiError}
          </div>
        )}

        <Input
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          error={errors.name}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          error={errors.email}
        />

        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            error={errors.password}
          />
          <button
            type="button"
            className="absolute right-4 top-[38px] text-slate-400 hover:text-primary-600 focus:outline-none"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <div className="relative mb-8">
          <Input
            label="Confirm Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            error={errors.confirmPassword}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center mt-6 py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed items-center gap-2 mb-6"
        >
          {isLoading ? (
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <>
              <UserPlus className="w-5 h-5" />
              Sign up
            </>
          )}
        </button>

        <p className="mt-8 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-500 hover:underline transition-all">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
