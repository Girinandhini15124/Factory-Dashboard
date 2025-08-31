import React from 'react';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Package, 
  DollarSign, 
  Eye, 
  MessageSquare, 
  TrendingUp,
  Calendar,
  Star
} from 'lucide-react';

const FarmerDashboard = () => {
  const [listings] = useState([
    {
      id: 1,
      title: 'Wheat Straw Bales',
      category: 'Straw',
      quantity: 500,
      unit: 'bales',
      pricePerUnit: 8,
      status: 'active',
      views: 45,
      offers: 3,
      createdAt: '2024-01-15',
    },
    {
      id: 2,
      title: 'Corn Husks',
      category: 'Husks',
      quantity: 200,
      unit: 'kg',
      pricePerUnit: 2,
      status: 'sold',
      views: 32,
      offers: 5,
      createdAt: '2024-01-10',
    },
  ]);

  const [recentOffers] = useState([
    {
      id: 1,
      listingTitle: 'Wheat Straw Bales',
      factoryName: 'EcoPaper Mills',
      offerPrice: 9,
      quantity: 100,
      status: 'pending',
      date: '2024-01-18',
    },
    {
      id: 2,
      listingTitle: 'Corn Husks',
      factoryName: 'BioPack Industries',
      offerPrice: 2.5,
      quantity: 150,
      status: 'accepted',
      date: '2024-01-16',
    },
  ]);

  const stats = [
    {
      title: 'Active Listings',
      value: listings.filter(l => l.status === 'active').length,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Total Revenue',
      value: '$2,450',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Pending Offers',
      value: recentOffers.filter(o => o.status === 'pending').length,
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'Profile Views',
      value: '156',
      icon: Eye,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'sold':
        return 'bg-gray-100 text-gray-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, John!</h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your listings today.</p>
        </div>
        <Link
          to="/farmer/create-listing"
          className="mt-4 sm:mt-0 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl inline-flex items-center transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create New Listing
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-2xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Listings */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">My Listings</h2>
            <Link
              to="/farmer/listings"
              className="text-green-600 hover:text-green-500 text-sm font-medium"
            >
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {listings.map((listing) => (
              <div key={listing.id} className="border border-gray-200 rounded-2xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{listing.title}</h3>
                    <p className="text-sm text-gray-500">
                      {listing.quantity} {listing.unit} • ${listing.pricePerUnit}/{listing.unit}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(listing.status)}`}>
                    {listing.status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {listing.views}
                    </span>
                    <span className="flex items-center">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      {listing.offers}
                    </span>
                  </div>
                  <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Offers */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Offers</h2>
            <Link
              to="/farmer/offers"
              className="text-green-600 hover:text-green-500 text-sm font-medium"
            >
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {recentOffers.map((offer) => (
              <div key={offer.id} className="border border-gray-200 rounded-2xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{offer.listingTitle}</h3>
                    <p className="text-sm text-gray-600">{offer.factoryName}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(offer.status)}`}>
                    {offer.status}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-gray-500">Offer: </span>
                    <span className="font-medium text-green-600">
                      ${offer.offerPrice} × {offer.quantity}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(offer.date).toLocaleDateString()}
                  </span>
                </div>

                {offer.status === 'pending' && (
                  <div className="flex space-x-2 mt-3">
                    <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg text-sm transition-colors">
                      Accept
                    </button>
                    <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded-lg text-sm transition-colors">
                      Decline
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/farmer/create-listing"
            className="flex items-center p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            <Plus className="w-8 h-8 text-green-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Create Listing</h3>
              <p className="text-sm text-gray-500">Add a new product</p>
            </div>
          </Link>

          <Link
            to="/listings"
            className="flex items-center p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            <TrendingUp className="w-8 h-8 text-blue-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Market Trends</h3>
              <p className="text-sm text-gray-500">Check current prices</p>
            </div>
          </Link>

          <Link
            to="/farmer/profile"
            className="flex items-center p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            <Star className="w-8 h-8 text-purple-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Update Profile</h3>
              <p className="text-sm text-gray-500">Improve your visibility</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;