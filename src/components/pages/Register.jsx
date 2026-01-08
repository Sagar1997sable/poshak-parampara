import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    otp: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const { users } = useUser();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();

    // Basic validation before sending OTP
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    // Simulate OTP sending (in real app, this would call an API)
    setTimeout(() => {
      // For demo, generate a random 6-digit OTP
      const generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem('registerOTP', generatedOTP);
      localStorage.setItem('registerPhone', formData.phone);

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
    const storedOTP = localStorage.getItem('registerOTP');
    const storedPhone = localStorage.getItem('registerPhone');

    if (formData.otp === storedOTP && formData.phone === storedPhone) {
      setOtpVerified(true);
      setSuccess('OTP verified successfully! Creating your account...');

      // Proceed with registration
      setTimeout(() => {
        handleCompleteRegistration();
      }, 1000);
    } else {
      setError('Invalid OTP. Please try again.');
      setLoading(false);
    }
  };

  const handleCompleteRegistration = () => {
    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const userExists = existingUsers.find(u => u.email === formData.email);
    if (userExists) {
      setError('User with this email already exists');
      setLoading(false);
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: 'user',
      createdAt: new Date().toISOString()
    };

    // Add to users list
    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    // Set current user
    localStorage.setItem('user', JSON.stringify(newUser));

    navigate('/dashboard');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otpVerified) {
      handleSendOTP(e);
    } else {
      handleVerifyOTP(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF7F2] flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 sm:space-y-8">
        <div>
          <h2 className="mt-6 text-center text-2xl sm:text-3xl font-serif text-[#4A1D24]">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-[#C9A24D] hover:text-[#B89542]">
              Sign in
            </Link>
          </p>
        </div>

        <form className="mt-6 sm:mt-8 space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-3 sm:space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#4A1D24]">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                disabled={otpSent}
                className="mt-1 block w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#C9A24D] focus:border-[#C9A24D] text-sm sm:text-base disabled:bg-gray-100"
                placeholder="Enter your full name"
              />
            </div>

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
                disabled={otpSent}
                className="mt-1 block w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#C9A24D] focus:border-[#C9A24D] text-sm sm:text-base disabled:bg-gray-100"
                placeholder="Enter your email"
              />
            </div>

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

            {!otpSent && (
              <>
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
                    placeholder="Create a password"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#4A1D24]">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#C9A24D] focus:border-[#C9A24D] text-sm sm:text-base"
                    placeholder="Confirm your password"
                  />
                </div>
              </>
            )}

            {otpSent && !otpVerified && (
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-[#4A1D24]">
                  Enter OTP (sent to your phone)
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
              {loading
                ? (otpSent ? 'Verifying...' : 'Sending OTP...')
                : (otpSent ? 'Verify OTP & Register' : 'Send OTP')
              }
            </button>

            {otpSent && !otpVerified && (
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
                Edit Details
              </button>
            )}
          </div>

          <div className="text-center">
            <Link to="/" className="text-sm text-[#7A5A4F] hover:text-[#C9A24D]">
              Back to home
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}