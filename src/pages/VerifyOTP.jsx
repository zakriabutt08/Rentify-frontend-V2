import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, RefreshCw, Timer } from 'lucide-react';
import Input from '../components/ui/Input';
import AuthLayout from './AuthLayout';
import { authService } from '../api/authService';
import { useAuth } from '../context/AuthContext';

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();
  
  const email = location.state?.email || '';

  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState('');
  
  // Temporary success messages (e.g. "OTP resent")
  const [successMsg, setSuccessMsg] = useState('');
  // Explicit flag to check if registration is successfully completed and verified
  const [isVerified, setIsVerified] = useState(false);
  
  // Timer state (60 seconds = 1 minute validation expiration)
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    if (!email) {
      navigate('/register');
    }
  }, [email, navigate]);

  // Countdown timer effect
  useEffect(() => {
    if (isVerified) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isVerified]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (timeLeft <= 0) {
      setError('Your OTP has expired. Please resend the code.');
      return;
    }

    if (!otp) {
      setError('Please enter the OTP');
      return;
    }

    setIsLoading(true);
    try {
      // 1. Verify OTP (which stores tokens in localStorage)
      await authService.verifyOtp({ email, otp });
      
      setIsVerified(true);
      setSuccessMsg(''); // Clear temporary resent messages
      
      // 2. Fetch user profile to log the user in immediately
      const profile = await authService.getProfile();
      setUser(profile);
      
      // 3. Redirect directly to the dashboard
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.detail || 'Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    setError('');
    setSuccessMsg('');
    try {
      await authService.resendOtp({ email });
      setSuccessMsg('A new OTP has been sent to your email.');
      setTimeLeft(60); // Reset timer to 1 minute
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to resend OTP.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AuthLayout 
      title="Verify Your Email" 
      subtitle={`We sent a 6-digit code to ${email}`}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-600 border border-red-200 text-sm font-medium animate-fade-in">
            {error}
          </div>
        )}
        
        {!isVerified && successMsg && (
          <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 text-sm font-medium flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            {successMsg}
          </div>
        )}

        {isVerified && (
          <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 text-sm font-medium flex items-center gap-2 animate-pulse">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            Email verified successfully! Activating session...
          </div>
        )}

        <div className="space-y-4">
          <Input
            label="Enter OTP Code"
            type="text"
            placeholder="e.g. 123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            className="text-center text-lg tracking-widest font-mono"
            disabled={timeLeft <= 0 || isVerified}
          />

          {/* OTP Timer Display */}
          <div className="flex items-center justify-center gap-1.5 py-1">
            {timeLeft > 0 ? (
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 font-medium">
                <Timer className="w-4 h-4 text-slate-400" />
                Code expires in:{' '}
                <span className="text-primary-600 font-bold font-mono">
                  {formatTime(timeLeft)}
                </span>
              </span>
            ) : (
              <span className="text-sm text-red-600 font-bold animate-pulse">
                OTP has expired. Please click "Resend OTP".
              </span>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !otp || isVerified || timeLeft <= 0}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all disabled:opacity-75 disabled:cursor-not-allowed items-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            'Verify Email'
          )}
        </button>

        <div className="text-center mt-6">
          <p className="text-sm text-slate-600 mb-2">Didn't receive the code?</p>
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending || isVerified || timeLeft > 0}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-primary-700 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isResending ? 'animate-spin' : ''}`} />
            {isResending ? 'Resending...' : 'Resend OTP'}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
