import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, CheckCircle2, RotateCw } from 'lucide-react';
import Input from '../components/ui/Input';
import AuthLayout from './AuthLayout';
import { authService } from '../api/authService';

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';

  const [step, setStep] = useState('otp'); // 'otp' or 'password'
  const [otp, setOtp] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    new_password: '',
    confirm_password: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [timeLeft, setTimeLeft] = useState(120);
  const [resendSuccess, setResendSuccess] = useState('');

  // Initialize or resume timer from localStorage
  useEffect(() => {
    if (email && step === 'otp') {
      const savedExpire = localStorage.getItem(`otp_expire_${email}`);
      const now = Date.now();
      if (!savedExpire || parseInt(savedExpire, 10) <= now) {
        // No valid timer, start fresh
        localStorage.setItem(`otp_expire_${email}`, (now + 120000).toString());
        setTimeLeft(120);
      } else {
        // Resume existing timer
        setTimeLeft(Math.floor((parseInt(savedExpire, 10) - now) / 1000));
      }
    }
  }, [email, step]);

  // Handle countdown tick
  useEffect(() => {
    if (step === 'otp' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step, timeLeft]);

  const handleResendOtp = async () => {
    setError('');
    setResendSuccess('');
    setIsLoading(true);
    try {
      await authService.forgotPassword({ email });
      localStorage.setItem(`otp_expire_${email}`, (Date.now() + 120000).toString());
      setTimeLeft(120);
      setOtp('');
      setResendSuccess('A new OTP has been sent to your email.');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to resend. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!email) {
      navigate('/forgot-password');
    }
  }, [email, navigate]);

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      await authService.verifyPasswordOtp({ email, otp });
      setStep('password');
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid OTP code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    
    if (passwords.new_password !== passwords.confirm_password) {
      setError('Passwords do not match');
      return;
    }
    if (passwords.new_password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      await authService.resetPassword({ 
        email, 
        new_password: passwords.new_password 
      });
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to reset password.');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <AuthLayout title="Password Reset" subtitle="Your password has been successfully reset.">
        <div className="text-center">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
          </div>
          <p className="text-slate-600 mb-8 max-w-sm mx-auto text-sm leading-relaxed">
            You can now log in to your account with your new password.
          </p>
          <Link
            to="/login"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 transition-all"
          >
            Go to Login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout 
      title={step === 'otp' ? "Verify OTP" : "Set New Password"} 
      subtitle={step === 'otp' ? "Enter the code sent to your email." : "Choose a strong new password."}
    >
      <form onSubmit={step === 'otp' ? handleVerifyOtp : handleResetPassword} className="space-y-6">
        
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-600 border border-red-200 text-sm font-medium">
            {error}
          </div>
        )}

        {step === 'otp' ? (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-[-12px] relative z-10 px-1">
              <label className="block text-sm font-semibold text-slate-700">OTP Code</label>
              <span className={`text-sm font-mono font-medium ${timeLeft <= 30 && timeLeft > 0 ? 'text-orange-500' : timeLeft === 0 ? 'text-red-500' : 'text-slate-500'}`}>
                {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}
              </span>
            </div>
            
            <Input
              type="text"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              className="text-center tracking-widest font-mono text-lg transition-all"
              required
              disabled={timeLeft === 0}
            />
            
            {timeLeft === 0 && (
              <p className="text-red-500 text-sm font-medium text-center mt-[-8px]">
                OTP expired. Please request a new one.
              </p>
            )}

            {resendSuccess && (
              <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 text-sm font-medium text-center mt-[-8px]">
                {resendSuccess}
              </div>
            )}

            <button
              type="button"
              onClick={handleResendOtp}
              disabled={timeLeft > 0 || isLoading}
              className="w-full flex justify-center py-2.5 px-4 rounded-xl border border-slate-200 shadow-sm text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed items-center gap-2 mt-2"
            >
              <RotateCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Resend OTP
            </button>
          </div>
        ) : (
          <>
            <div className="relative">
              <Input
                label="New Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={passwords.new_password}
                onChange={(e) => setPasswords({...passwords, new_password: e.target.value})}
                required
              />
              <button
                type="button"
                className="absolute right-4 top-[38px] text-slate-400 hover:text-primary-600 focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Input
              label="Confirm New Password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={passwords.confirm_password}
              onChange={(e) => setPasswords({...passwords, confirm_password: e.target.value})}
              required
            />
          </>
        )}

        <button
          type="submit"
          disabled={isLoading || (step === 'otp' ? (!otp || timeLeft === 0) : (!passwords.new_password || !passwords.confirm_password))}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed items-center gap-2"
        >
          {isLoading ? (
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            step === 'otp' ? 'Verify Code' : <><Lock className="w-5 h-5" /> Reset Password</>
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
