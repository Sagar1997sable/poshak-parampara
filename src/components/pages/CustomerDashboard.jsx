import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { Link } from 'react-router-dom';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const { orders } = useOrders();
  const [userOrders, setUserOrders] = useState([]);

  useEffect(() => {
    if (user && orders) {
      const filteredOrders = orders.filter(order => order.userId === user.id);
      setUserOrders(filteredOrders);
    }
  }, [user, orders]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'processing': return 'text-blue-600 bg-blue-100';
      case 'shipped': return 'text-purple-600 bg-purple-100';
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FBF7F2] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif text-[#4A1D24] mb-4">Please log in to view your dashboard</h2>
          <Link to="/login" className="bg-[#C9A24D] text-white px-6 py-2 rounded-md hover:bg-[#B89542]">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF7F2] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-[#4A1D24] mb-2">My Dashboard</h1>
          <p className="text-[#7A5A4F]">Welcome back, {user.name}!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Account Information */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-serif text-[#4A1D24] mb-4">Account Information</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-[#7A5A4F]">Name</label>
                  <p className="text-[#4A1D24]">{user.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A5A4F]">Email</label>
                  <p className="text-[#4A1D24]">{user.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A5A4F]">Phone</label>
                  <p className="text-[#4A1D24]">{user.phone}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A5A4F]">Member Since</label>
                  <p className="text-[#4A1D24]">{formatDate(user.createdAt)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-serif text-[#4A1D24] mb-4">Order History</h2>

              {userOrders.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-[#7A5A4F] mb-4">You haven't placed any orders yet.</p>
                  <Link to="/" className="bg-[#C9A24D] text-white px-6 py-2 rounded-md hover:bg-[#B89542]">
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {userOrders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium text-[#4A1D24]">Order #{order.id}</h3>
                          <p className="text-sm text-[#7A5A4F]">{formatDate(order.date)}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="text-sm text-[#7A5A4F]">
                          {order.items.length} item{order.items.length !== 1 ? 's' : ''} • ₹{order.total.toLocaleString()}
                        </div>
                        <button className="text-[#C9A24D] hover:text-[#B89542] text-sm font-medium">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-center">
              <div className="text-2xl mb-2">🛍️</div>
              <h3 className="font-medium text-[#4A1D24]">Continue Shopping</h3>
              <p className="text-sm text-[#7A5A4F]">Browse our collection</p>
            </div>
          </Link>

          <Link to="/cart" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-center">
              <div className="text-2xl mb-2">🛒</div>
              <h3 className="font-medium text-[#4A1D24]">View Cart</h3>
              <p className="text-sm text-[#7A5A4F]">Check your items</p>
            </div>
          </Link>

          <Link to="/profile" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-center">
              <div className="text-2xl mb-2">👤</div>
              <h3 className="font-medium text-[#4A1D24]">Edit Profile</h3>
              <p className="text-sm text-[#7A5A4F]">Update your information</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
