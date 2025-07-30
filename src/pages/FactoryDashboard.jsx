import React from 'react';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Package, 
  MessageSquare, 
  Users, 
  TrendingDown,
  Calendar,
  Filter,
  Clock
} from 'lucide-react';

const FactoryDashboard = () => {
  const [savedSearches] = useState([
    { id: 1, term: 'wheat straw', count: 15, location: 'California' },
    { id: 2, term: 'corn husks', count: 8, location: 'Iowa' },
    { id: 3, term: 'rice hulls', count: 12, location: 'Texas' },
  ]);

  const [recentOffers] = useState([
    {
      id: 1,
      listingTitle: 'Wheat Straw Bales',
      farmerName: 'John Smith',
      offerPrice: 9,
      quantity: 100,
      status: 'pending',
      date: '2024-01-18',
    },
    {
      id: 2,
      listingTitle: 'Rice Hulls',
      farmerName: 'Mary Johnson',
      offerPrice: 3,
      quantity: 200,
      status: 'accepted',
      date: '2024-01-16',
    },
  ]);

  const [recentContacts] = useState([
    {
      id: 1,
      farmerName: 'John Smith',
      farmLocation: 'California',
      lastContact: '2024-01-18',
      productTypes: ['Wheat Straw', 'Barley Residue'],
      rating: 4.8,
    },
    {
      id: 2,
      farmerName: 'Mary Johnson',
      farmLocation: 'Texas',
      lastContact: '2024-01-16',
      productTypes: ['Rice Hulls', 'Corn Husks'],
      rating: 4.9,
    },
  ]);

  const stats = [
    {
      title: 'Active Searches',
      value: savedSearches.length,
      icon: Search,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Pending Offers',
      value: recentOffers.filter(o => o.status === 'pending').length,
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'Connected Farmers',
      value: recentContacts.length,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Cost Savings',
      value: '$12,500',
      icon: TrendingDown,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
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
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, GreenTech Industries!</h1>
          <p className="text-gray-600 mt-2">Find the best agricultural materials for your production needs.</p>
        </div>
        <Link
          to="/listings"
          className="mt-4 sm:mt-0 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl inline-flex items-center transition-colors"
        >
          <Search className="w-5 h-5 mr-2" />
          Browse Products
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
        {/* Saved Searches */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Saved Searches</h2>
            <Link
              to="/listings"
              className="text-green-600 hover:text-green-500 text-sm font-medium"
            >
              New Search
            </Link>
          </div>

          <div className="space-y-4">
            {savedSearches.map((search) => (
              <div key={search.id} className="border border-gray-200 rounded-2xl p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 capitalize">{search.term}</h3>
                    <p className="text-sm text-gray-500">{search.location}</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                    {search.count} results
                  </span>
                </div>
                <button className="text-green-600 hover:text-green-500 text-sm font-medium">
                  View Results →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Offers */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Offers</h2>
            <Link
              to="/factory/offers"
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
                    <p className="text-sm text-gray-600">{offer.farmerName}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(offer.status)}`}>
                    {offer.status}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-gray-500">Your Offer: </span>
                    <span className="font-medium text-green-600">
                      ${offer.offerPrice} × {offer.quantity}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(offer.date).toLocaleDateString()}
                  </span>
                </div>

                {offer.status === 'accepted' && (
                  <div className="mt-3">
                    <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg text-sm transition-colors">
                      Contact Farmer
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Connected Farmers */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Connected Farmers</h2>
          <Link
            to="/factory/contacts"
            className="text-green-600 hover:text-green-500 text-sm font-medium"
          >
            View All Contacts
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentContacts.map((contact) => (
            <div key={contact.id} className="border border-gray-200 rounded-2xl p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-semibold">
                      {contact.farmerName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{contact.farmerName}</h3>
                    <p className="text-sm text-gray-500">{contact.farmLocation}</p>
                  </div>
                </div>
                <div className="flex items-center text-yellow-400">
                  <span className="text-sm font-medium mr-1">{contact.rating}</span>
                  <span>⭐</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {contact.productTypes.map((product, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                  >
                    {product}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  Last contact: {new Date(contact.lastContact).toLocaleDateString()}
                </span>
                <button className="text-green-600 hover:text-green-500 font-medium">
                  Contact
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/listings"
            className="flex items-center p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            <Search className="w-8 h-8 text-green-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Search Products</h3>
              <p className="text-sm text-gray-500">Find materials you need</p>
            </div>
          </Link>

          <Link
            to="/factory/contacts"
            className="flex items-center p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            <Users className="w-8 h-8 text-blue-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Manage Contacts</h3>
              <p className="text-sm text-gray-500">View farmer relationships</p>
            </div>
          </Link>

          <Link
            to="/factory/profile"
            className="flex items-center p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            <Package className="w-8 h-8 text-purple-500 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Update Requirements</h3>
              <p className="text-sm text-gray-500">Set material preferences</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FactoryDashboard;