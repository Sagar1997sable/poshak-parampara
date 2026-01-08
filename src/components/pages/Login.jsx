import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

export default function Login() {
  const [loginMethod, setLoginMethod] = useState('password'); // 'password' or 'otp'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    phone: '',
    otp: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const { loginAsAdmin } = useUser();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!formData.phone) {
      setError('Please enter your phone number');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    // Simulate OTP sending (in real app, this would call an API)
    setTimeout(() => {
      // For demo, generate a random 6-digit OTP
      const generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem('demoOTP', generatedOTP);
      localStorage.setItem('otpPhone', formData.phone);

      setOtpSent(true);
      setSuccess(`OTP sent to ${formData.phone}. Demo OTP: ${generatedOTP}`);
      setLoading(false);
    }, 2000);
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (!formData.otp) {
      setError('Please enter the OTP');
      return;
    }

    setLoading(true);
    setError('');

    // Check OTP (in real app, this would verify with backend)
    const storedOTP = localStorage.getItem('demoOTP');
    const storedPhone = localStorage.getItem('otpPhone');

    if (formData.otp === storedOTP && formData.phone === storedPhone) {
      setOtpVerified(true);
      setSuccess('OTP verified successfully!');

      // Check if user exists, if not create one
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      let user = existingUsers.find(u => u.phone === formData.phone);

      if (!user) {
        // Create new user
        user = {
          id: Date.now(),
          name: `User${Date.now()}`,
          email: `user${Date.now()}@demo.com`,
          phone: formData.phone,
          role: 'user',
          createdAt: new Date().toISOString()
        };
        existingUsers.push(user);
        localStorage.setItem('users', JSON.stringify(existingUsers));
      }

      // Login user
      localStorage.setItem('user', JSON.stringify(user));
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } else {
      setError('Invalid OTP. Please try again.');
    }

    setLoading(false);
  };

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simple demo login - any email/password works for regular users
    // Admin login with specific credentials
    if (formData.email === 'admin@poshak.com' && formData.password === 'admin123') {
      loginAsAdmin();
      navigate('/admin');
    } else {
      // For demo purposes, any other credentials create a demo user
      const demoUser = {
        id: Date.now(),
        name: formData.email.split('@')[0],
        email: formData.email,
        phone: '9999999999',
        role: 'user',
        createdAt: new Date().toISOString()
      };

      // Save demo user to localStorage
      localStorage.setItem('user', JSON.stringify(demoUser));

      // Add to users list if not exists
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const userExists = existingUsers.find(u => u.email === formData.email);
      if (!userExists) {
        existingUsers.push(demoUser);
        localStorage.setItem('users', JSON.stringify(existingUsers));
      }

      navigate('/dashboard');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#FBF7F2] flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 sm:space-y-8">
        <div>
          <h2 className="mt-6 text-center text-2xl sm:text-3xl font-serif text-[#4A1D24]">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{' '}
            <Link to="/register" className="font-medium text-[#C9A24D] hover:text-[#B89542]">
              create a new account
            </Link>
          </p>
        </div>

        {/* Login Method Toggle */}
        <div className="flex justify-center">
          <div className="bg-gray-100 p-1 rounded-lg w-full max-w-xs">
            <button
              onClick={() => {
                setLoginMethod('password');
                setError('');
                setSuccess('');
                setOtpSent(false);
                setOtpVerified(false);
              }}
              className={`w-1/2 py-2 px-4 rounded-md text-sm font-medium transition ${
                loginMethod === 'password'
                  ? 'bg-white text-[#4A1D24] shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Password
            </button>
            <button
              onClick={() => {
                setLoginMethod('otp');
                setError('');
                setSuccess('');
                setOtpSent(false);
                setOtpVerified(false);
              }}
              className={`w-1/2 py-2 px-4 rounded-md text-sm font-medium transition ${
                loginMethod === 'otp'
                  ? 'bg-white text-[#4A1D24] shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              OTP Login
            </button>
          </div>
        </div>

        {/* Password Login Form */}
        {loginMethod === 'password' && (
          <form className="mt-6 sm:mt-8 space-y-4 sm:space-y-6" onSubmit={handlePasswordLogin}>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#4A1D24]">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#C9A24D] focus:border-[#C9A24D] text-sm sm:text-base"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-[#4A1D24]">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#C9A24D] focus:border-[#C9A24D] text-sm sm:text-base"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-md">
                {error}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 sm:py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#C9A24D] hover:bg-[#B89542] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C9A24D] disabled:opacity-50 transition"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>
        )}

        {/* OTP Login Form */}
        {loginMethod === 'otp' && (
          <form className="mt-6 sm:mt-8 space-y-4 sm:space-y-6" onSubmit={otpSent ? handleVerifyOTP : handleSendOTP}>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#4A1D24]">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={otpSent}
                  className="mt-1 block w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#C9A24D] focus:border-[#C9A24D] text-sm sm:text-base disabled:bg-gray-100"
                  placeholder="Enter your phone number"
                />
              </div>

              {otpSent && (
                <div>
                  <label htmlFor="otp" className="block text-sm font-medium text-[#4A1D24]">
                    Enter OTP
                  </label>
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    required
                    value={formData.otp}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#C9A24D] focus:border-[#C9A24D] text-sm sm:text-base text-center tracking-widest"
                    placeholder="000000"
                    maxLength="6"
                  />
                </div>
              )}
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-md">
                {error}
              </div>
            )}

            {success && (
              <div className="text-green-600 text-sm text-center bg-green-50 p-3 rounded-md">
                {success}
              </div>
            )}

            <div className="space-y-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 sm:py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#C9A24D] hover:bg-[#B89542] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C9A24D] disabled:opacity-50 transition"
              >
                {loading ? (otpSent ? 'Verifying...' : 'Sending...') : (otpSent ? 'Verify OTP' : 'Send OTP')}
              </button>

              {otpSent && (
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setFormData({ ...formData, otp: '' });
                    setError('');
                    setSuccess('');
                  }}
                  className="w-full flex justify-center py-2 px-4 border border-[#C9A24D] rounded-md shadow-sm text-sm font-medium text-[#C9A24D] hover:bg-[#C9A24D] hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C9A24D] transition"
                >
                  Change Phone Number
                </button>
              )}
            </div>
          </form>
        )}

        <div className="text-center">
          <Link to="/" className="text-sm text-[#7A5A4F] hover:text-[#C9A24D]">
            Back to home
          </Link>
        </div>

        {/* Demo credentials */}
        {loginMethod === 'password' && (
          <div className="bg-gray-50 p-3 sm:p-4 rounded-md border border-gray-200">
            <p className="text-sm text-gray-600 mb-2 font-medium">Demo Credentials:</p>
            <p className="text-xs text-gray-500">Admin: admin@poshak.com / admin123</p>
            <p className="text-xs text-gray-500">User: any email / any password</p>
          </div>
        )}

        {loginMethod === 'otp' && (
          <div className="bg-blue-50 p-3 sm:p-4 rounded-md border border-blue-200">
            <p className="text-sm text-blue-600 mb-2 font-medium">Demo OTP:</p>
            <p className="text-xs text-blue-500">Enter any 10-digit phone number</p>
            <p className="text-xs text-blue-500">OTP will be shown after sending</p>
          </div>
        )}
      </div>
    </div>
  );
}