import { useState } from 'react';
import { useUser } from '../../context/UserContext';

export default function RegisterModal() {
  const { showRegisterModal, setShowRegisterModal, registerUser } = useUser();
  const [mobileNumber, setMobileNumber] = useState('');
  const [error, setError] = useState('');

  if (!showRegisterModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!mobileNumber || mobileNumber.length !== 10 || !/^\d+$/.test(mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    registerUser(mobileNumber);
    setMobileNumber('');
    setError('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-4">
        <h2 className="text-2xl font-serif text-[#4A1D24] mb-4">Register to Continue</h2>
        <p className="text-gray-600 mb-6">Please enter your mobile number to proceed with the purchase.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-2">
              Mobile Number
            </label>
            <input
              type="tel"
              id="mobile"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
              placeholder="Enter 10-digit mobile number"
              maxLength="10"
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setShowRegisterModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#C9A24D] text-white px-4 py-2 rounded-lg hover:bg-[#B89542] transition"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}