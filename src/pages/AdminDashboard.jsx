import React, { useState } from 'react';
import { 
  Users, 
  Package, 
  DollarSign, 
  TrendingUp, 
  Activity,
  CheckCircle,
} from 'lucide-react';
import { IndianRupee } from "lucide-react"; 

const AdminDashboard = () => {
  const [stats] = useState([
    {
      title: 'Total Users',
      value: '2,543',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Total Listings',
      value: '186',
      icon: Package,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Total Revenue',
      value: '₹45,892',
      icon: IndianRupee,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },

  ]);

  const [recentActivity] = useState([
    {
      id: 1,
      user: 'John Smith (Farmer)',
      action: 'Created new listing: Wheat Straw Bales',
      time: '2 hours ago',
      type: 'listing',
    },
    {
      id: 2,
      user: 'EcoPaper Mills (Factory)',
      action: 'Made offer on Rice Hulls listing',
      time: '3 hours ago',
      type: 'offer',
    },
    {
      id: 3,
      user: 'Mary Johnson (Farmer)',
      action: 'Accepted offer from BioPack Industries',
      time: '5 hours ago',
      type: 'transaction',
    },
    {
      id: 4,
      user: 'GreenTech Industries (Factory)',
      action: 'Registered new account',
      time: '6 hours ago',
      type: 'registration',
    },
  ]);

  const [pendingApprovals] = useState([
    // Example: remove these to test "no pending approvals"
    {
      id: 1,
      type: 'listing',
      title: 'Corn Husks - Premium Quality',
      user: 'Mike Wilson',
      submitted: '2024-01-18',
      status: 'pending',
    },
    {
      id: 2,
      type: 'factory',
      title: 'BioChem Solutions Factory Registration',
      user: 'BioChem Solutions',
      submitted: '2024-01-17',
      status: 'pending',
    },
  ]);

  const getActivityIcon = (type) => {
    switch (type) {
      case 'listing':
        return <Package className="w-4 h-4 text-green-500" />;
      case 'offer':
        return <IndianRupee className="w-4 h-4 text-blue-500" />; 
      case 'transaction':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'registration':
        return <Users className="w-4 h-4 text-purple-500" />;
      default:
        return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="px-4 sm:px-2 lg:px-2 py-2 space-y-8">
      {/* Global Header */}
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overveiw</h1>
        <p className="text-sm text-gray-500">Monitor and manage the Green Bridge platform.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-2xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <span className="text-green-600 text-sm font-medium">{stat.change}</span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50">
                <div className="flex-shrink-0 mt-1">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.user}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Pending Approvals</h2>
          {pendingApprovals.length > 0 ? (
            <div className="space-y-4">
              {pendingApprovals.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-5xl p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.user}</p>
                    </div>
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                      Pending
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Submitted: {new Date(item.submitted).toLocaleDateString()}
                    </span>
                    <div className="flex space-x-2">
                      <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-xs transition-colors">
                        Approve
                      </button>
                      <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs transition-colors">
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No pending approvals.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
