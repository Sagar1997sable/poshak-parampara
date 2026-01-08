import { useState, useEffect } from 'react';
import { useUser } from '../../context/UserContext';
import { useOrders } from '../../context/OrderContext';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const { user, users } = useUser();
  const { orders, updateOrderStatus } = useOrders();
  const [activeTab, setActiveTab] = useState('overview');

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

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const totalUsers = users.length;

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#FBF7F2] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif text-[#4A1D24] mb-4">Access Denied</h2>
          <p className="text-[#7A5A4F] mb-4">You don't have permission to access this page.</p>
          <Link to="/" className="bg-[#C9A24D] text-white px-6 py-2 rounded-md hover:bg-[#B89542]">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF7F2] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-[#4A1D24] mb-2">Admin Dashboard</h1>
          <p className="text-[#7A5A4F]">Manage your e-commerce platform</p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {['overview', 'orders', 'users', 'products'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-[#C9A24D] text-[#C9A24D]'
                    : 'border-transparent text-[#7A5A4F] hover:text-[#4A1D24] hover:border-gray-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="text-2xl mr-4">📦</div>
                <div>
                  <p className="text-sm text-[#7A5A4F]">Total Orders</p>
                  <p className="text-2xl font-bold text-[#4A1D24]">{orders.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="text-2xl mr-4">💰</div>
                <div>
                  <p className="text-sm text-[#7A5A4F]">Total Revenue</p>
                  <p className="text-2xl font-bold text-[#4A1D24]">₹{totalRevenue.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="text-2xl mr-4">👥</div>
                <div>
                  <p className="text-sm text-[#7A5A4F]">Total Users</p>
                  <p className="text-2xl font-bold text-[#4A1D24]">{totalUsers}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="text-2xl mr-4">⏳</div>
                <div>
                  <p className="text-sm text-[#7A5A4F]">Pending Orders</p>
                  <p className="text-2xl font-bold text-[#4A1D24]">{pendingOrders}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-serif text-[#4A1D24]">Order Management</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-medium text-[#4A1D24]">Order #{order.id}</h3>
                        <p className="text-sm text-[#7A5A4F]">{formatDate(order.date)}</p>
                        <p className="text-sm text-[#7A5A4F]">Customer: {order.customerName}</p>
                      </div>
                      <div className="text-right">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <p className="text-sm font-medium text-[#4A1D24] mt-1">₹{order.total.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="text-sm text-[#7A5A4F]">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-serif text-[#4A1D24]">User Management</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {users.map((userData) => (
                  <div key={userData.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-medium text-[#4A1D24]">{userData.name}</h3>
                        <p className="text-sm text-[#7A5A4F]">{userData.email}</p>
                        <p className="text-sm text-[#7A5A4F]">{userData.phone}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          userData.role === 'admin' ? 'text-red-600 bg-red-100' : 'text-blue-600 bg-blue-100'
                        }`}>
                          {userData.role}
                        </span>
                        <p className="text-sm text-[#7A5A4F] mt-1">Joined: {formatDate(userData.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-serif text-[#4A1D24]">Product Management</h2>
              <p className="text-sm text-[#7A5A4F] mt-1">Product management features coming soon...</p>
            </div>
            <div className="p-6">
              <div className="text-center py-8">
                <p className="text-[#7A5A4F]">Product CRUD operations will be implemented here.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
