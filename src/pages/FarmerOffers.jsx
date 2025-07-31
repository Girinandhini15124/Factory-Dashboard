import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  DollarSign, 
  Calendar,
  Search,
  Filter,
  Building,
  Package,
  Eye
} from 'lucide-react';

const FarmerOffers = () => {
  const [offers, setOffers] = useState([
    {
      id: 1,
      listingTitle: 'Wheat Straw Bales',
      listingId: 1,
      factoryName: 'EcoPaper Mills',
      factoryId: 1,
      offerPrice: 9,
      originalPrice: 8,
      quantity: 100,
      totalValue: 900,
      status: 'pending',
      date: '2024-01-18',
      message: 'We are interested in your wheat straw for our paper production. Can you deliver within 2 weeks?',
      contactInfo: {
        name: 'John Smith',
        email: 'john@ecopaper.com',
        phone: '+1-555-0123'
      }
    },
    {
      id: 2,
      listingTitle: 'Corn Husks',
      listingId: 2,
      factoryName: 'BioPack Industries',
      factoryId: 2,
      offerPrice: 2.5,
      originalPrice: 2,
      quantity: 150,
      totalValue: 375,
      status: 'accepted',
      date: '2024-01-16',
      message: 'Perfect quality for our packaging needs. Ready to proceed with the purchase.',
      contactInfo: {
        name: 'Sarah Johnson',
        email: 'sarah@biopack.com',
        phone: '+1-555-0456'
      }
    },
    {
      id: 3,
      listingTitle: 'Rice Straw',
      listingId: 3,
      factoryName: 'Green Compost Co.',
      factoryId: 3,
      offerPrice: 3.2,
      originalPrice: 3.5,
      quantity: 200,
      totalValue: 640,
      status: 'rejected',
      date: '2024-01-19',
      message: 'We can offer $3.2 per kg for bulk purchase. Let us know if this works for you.',
      contactInfo: {
        name: 'Mike Wilson',
        email: 'mike@greencompost.com',
        phone: '+1-555-0789'
      }
    },
    {
      id: 4,
      listingTitle: 'Wheat Straw Bales',
      listingId: 1,
      factoryName: 'Farm Supply Co.',
      factoryId: 4,
      offerPrice: 8.5,
      originalPrice: 8,
      quantity: 50,
      totalValue: 425,
      status: 'pending',
      date: '2024-01-20',
      message: 'Looking for high-quality straw for animal bedding. Can you provide samples?',
      contactInfo: {
        name: 'Lisa Brown',
        email: 'lisa@farmsupply.com',
        phone: '+1-555-0321'
      }
    }
  ]);

  const [filters, setFilters] = useState({
    status: 'all',
    search: '',
  });

  const [sortBy, setSortBy] = useState('date');

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'expired':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriceChangeColor = (offerPrice, originalPrice) => {
    if (offerPrice > originalPrice) return 'text-green-600';
    if (offerPrice < originalPrice) return 'text-red-600';
    return 'text-gray-600';
  };

  const filteredOffers = offers
    .filter(offer => {
      const matchesStatus = filters.status === 'all' || offer.status === filters.status;
      const matchesSearch = offer.listingTitle.toLowerCase().includes(filters.search.toLowerCase()) ||
                          offer.factoryName.toLowerCase().includes(filters.search.toLowerCase());
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date);
        case 'price':
          return b.offerPrice - a.offerPrice;
        case 'value':
          return b.totalValue - a.totalValue;
        default:
          return 0;
      }
    });

  const handleAcceptOffer = (offerId) => {
    setOffers(offers.map(offer => 
      offer.id === offerId ? { ...offer, status: 'accepted' } : offer
    ));
  };

  const handleRejectOffer = (offerId) => {
    setOffers(offers.map(offer => 
      offer.id === offerId ? { ...offer, status: 'rejected' } : offer
    ));
  };

  const stats = {
    total: offers.length,
    pending: offers.filter(o => o.status === 'pending').length,
    accepted: offers.filter(o => o.status === 'accepted').length,
    rejected: offers.filter(o => o.status === 'rejected').length,
    totalValue: offers.filter(o => o.status === 'accepted').reduce((sum, o) => sum + o.totalValue, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Offers Received</h1>
          <p className="text-gray-600 mt-2">Manage offers from factories for your agricultural waste products</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Offers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Accepted</p>
              <p className="text-2xl font-bold text-green-600">{stats.accepted}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">${stats.totalValue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search offers..."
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
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="date">Date Received</option>
            <option value="price">Offer Price</option>
            <option value="value">Total Value</option>
          </select>
        </div>
      </div>

      {/* Offers List */}
      <div className="space-y-4">
        {filteredOffers.map((offer) => (
          <div key={offer.id} className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{offer.listingTitle}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(offer.status)}`}>
                    {offer.status}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <Building className="w-4 h-4 mr-1" />
                    {offer.factoryName}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(offer.date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
              {/* Price Comparison */}
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Price Comparison</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Your Price:</span>
                    <span className="font-medium">${offer.originalPrice}/{offer.listingTitle.includes('Bales') ? 'bale' : 'kg'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Offer Price:</span>
                    <span className={`font-medium ${getPriceChangeColor(offer.offerPrice, offer.originalPrice)}`}>
                      ${offer.offerPrice}/{offer.listingTitle.includes('Bales') ? 'bale' : 'kg'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Quantity:</span>
                    <span className="font-medium">{offer.quantity} {offer.listingTitle.includes('Bales') ? 'bales' : 'kg'}</span>
                  </div>
                  <div className="flex justify-between border-t pt-1">
                    <span className="text-gray-500">Total Value:</span>
                    <span className="font-medium text-green-600">${offer.totalValue}</span>
                  </div>
                </div>
              </div>

              {/* Factory Info */}
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Factory Contact</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Contact:</span>
                    <span className="font-medium">{offer.contactInfo.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Email:</span>
                    <span className="font-medium text-blue-600">{offer.contactInfo.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Phone:</span>
                    <span className="font-medium">{offer.contactInfo.phone}</span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Message</h4>
                <p className="text-sm text-gray-600 line-clamp-3">{offer.message}</p>
              </div>
            </div>

            {/* Actions */}
            {offer.status === 'pending' && (
              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleAcceptOffer(offer.id)}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-2xl flex items-center justify-center transition-colors"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Accept Offer
                </button>
                <button
                  onClick={() => handleRejectOffer(offer.id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-2xl flex items-center justify-center transition-colors"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Decline Offer
                </button>
              </div>
            )}

            {offer.status === 'accepted' && (
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center text-green-600">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Offer Accepted</span>
                </div>
              </div>
            )}

            {offer.status === 'rejected' && (
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center text-red-600">
                  <XCircle className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Offer Declined</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredOffers.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No offers found</h3>
          <p className="text-gray-500 mb-6">When factories make offers on your listings, they will appear here.</p>
        </div>
      )}
    </div>
  );
};

export default FarmerOffers; 