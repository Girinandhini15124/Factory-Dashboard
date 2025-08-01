import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Eye, 
  MessageSquare, 
  Edit, 
  Trash2, 
  Search,
  Calendar,
  Package
} from 'lucide-react';

const FarmerListings = () => {
  const [listings, setListings] = useState([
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
      description: 'High-quality wheat straw bales suitable for paper production and animal bedding.',
      location: 'Springfield, IL',
      qualityGrade: 'A',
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
      description: 'Clean corn husks perfect for packaging and crafts.',
      location: 'Springfield, IL',
      qualityGrade: 'B',
    },
    {
      id: 3,
      title: 'Rice Straw',
      category: 'Straw',
      quantity: 300,
      unit: 'kg',
      pricePerUnit: 3.5,
      status: 'active',
      views: 28,
      offers: 2,
      createdAt: '2024-01-20',
      description: 'Premium rice straw for mulching and composting.',
      location: 'Springfield, IL',
      qualityGrade: 'A',
    },
    {
      id: 4,
      title: 'Coconut Shells',
      category: 'Shells',
      quantity: 150,
      unit: 'kg',
      pricePerUnit: 4.5,
      status: 'active',
      views: 35,
      offers: 4,
      createdAt: '2024-01-22',
      description: 'Clean coconut shells perfect for activated carbon production.',
      location: 'Springfield, IL',
      qualityGrade: 'A',
    },
    {
      id: 5,
      title: 'Sugarcane Bagasse',
      category: 'Bagasse',
      quantity: 1000,
      unit: 'kg',
      pricePerUnit: 1.8,
      status: 'active',
      views: 42,
      offers: 6,
      createdAt: '2024-01-18',
      description: 'High-quality sugarcane bagasse for paper and biofuel production.',
      location: 'Springfield, IL',
      qualityGrade: 'B',
    },
    {
      id: 6,
      title: 'Banana Leaves',
      category: 'Leaves',
      quantity: 200,
      unit: 'kg',
      pricePerUnit: 3.2,
      status: 'active',
      views: 25,
      offers: 3,
      createdAt: '2024-01-25',
      description: 'Fresh banana leaves for packaging and traditional crafts.',
      location: 'Springfield, IL',
      qualityGrade: 'A',
    },
  ]);

  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    search: '',
  });

  const [sortBy, setSortBy] = useState('createdAt');

  const categories = [
    'Straw', 
    'Husks', 
    'Stalks', 
    'Shells', 
    'Chaff', 
    'Bagasse', 
    'Leaves',
    'Branches',
    'Roots',
    'Seeds',
    'Pulp',
    'Fibers',
    'Compost',
    'Mulch',
    'Other'
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'sold':
        return 'bg-gray-100 text-gray-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getQualityColor = (grade) => {
    switch (grade) {
      case 'A':
        return 'bg-green-100 text-green-800';
      case 'B':
        return 'bg-blue-100 text-blue-800';
      case 'C':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredListings = listings
    .filter(listing => {
      const matchesStatus = filters.status === 'all' || listing.status === filters.status;
      const matchesCategory = filters.category === 'all' || listing.category === filters.category;
      const matchesSearch = listing.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                          listing.description.toLowerCase().includes(filters.search.toLowerCase());
      return matchesStatus && matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'createdAt':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'price':
          return b.pricePerUnit - a.pricePerUnit;
        case 'views':
          return b.views - a.views;
        case 'offers':
          return b.offers - a.offers;
        default:
          return 0;
      }
    });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      setListings(listings.filter(listing => listing.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setListings(listings.map(listing => 
      listing.id === id ? { ...listing, status: newStatus } : listing
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Listings</h1>
          <p className="text-gray-600 mt-2">Manage your agricultural waste product listings</p>
        </div>
        <Link
          to="/farmer/create-listing"
          className="mt-4 sm:mt-0 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl inline-flex items-center transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create New Listing
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search listings..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="sold">Sold</option>
            <option value="expired">Expired</option>
            <option value="draft">Draft</option>
          </select>

          {/* Category Filter */}
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="createdAt">Date Created</option>
            <option value="price">Price</option>
            <option value="views">Views</option>
            <option value="offers">Offers</option>
          </select>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredListings.map((listing) => (
          <div key={listing.id} className="bg-white rounded-2xl shadow-md overflow-hidden">
            {/* Content (no image) */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">{listing.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{listing.category}</p>
                  <p className="text-sm text-gray-600 line-clamp-2">{listing.description}</p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Quantity:</span>
                  <span className="font-medium">{listing.quantity} {listing.unit}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Price:</span>
                  <span className="font-medium text-green-600">${listing.pricePerUnit}/{listing.unit}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Location:</span>
                  <span className="font-medium">{listing.location}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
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
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(listing.createdAt).toLocaleDateString()}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <Link
                    to={`/farmer/edit-listing/${listing.id}`}
                    className="flex items-center px-3 py-2 text-sm text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(listing.id)}
                    className="flex items-center px-3 py-2 text-sm text-red-600 hover:text-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </button>
                </div>

                {listing.status === 'active' && (
                  <select
                    value={listing.status}
                    onChange={(e) => handleStatusChange(listing.id, e.target.value)}
                    className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                    <option value="expired">Expired</option>
                  </select>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredListings.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No listings found</h3>
          <p className="text-gray-500 mb-6">Create your first listing to start selling your agricultural waste products.</p>
          <Link
            to="/farmer/create-listing"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl inline-flex items-center transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Your First Listing
          </Link>
        </div>
      )}
    </div>
  );
};

export default FarmerListings; 