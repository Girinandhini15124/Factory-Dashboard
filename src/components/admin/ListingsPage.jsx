import React, { useState } from 'react';
import Swal from 'sweetalert2';
import {
  Search,
  Filter,
  Package,
  MapPin,
  Calendar,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  X
} from 'lucide-react';
import { IndianRupee } from "lucide-react";

const ListingsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedListings, setSelectedListings] = useState([]);
  const [showViewBackdrop, setShowViewBackdrop] = useState(false);
  const [showEditBackdrop, setShowEditBackdrop] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [editedStatus, setEditedStatus] = useState('');
  const [listings, setListings] = useState([
    {
      id: 1,
      title: 'Premium Wheat Straw Bales',
      category: 'Straw',
      farmer: 'John Smith',
      location: 'Sacramento, CA',
      quantity: '200 tons',
      price: '₹15,000',
      status: 'active',
      posted: '2024-01-18',
      views: 45,
      inquiries: 8,
      description: 'High-quality wheat straw bales, perfect for paper manufacturing.'
    },
    {
      id: 2,
      title: 'Organic Rice Hulls',
      category: 'Hulls',
      farmer: 'Mary Johnson',
      location: 'Austin, TX',
      quantity: '150 tons',
      price: '₹12,500',
      status: 'pending',
      posted: '2024-01-17',
      views: 23,
      inquiries: 3,
      description: 'Organic certified rice hulls suitable for bio-fuel production.'
    },
    {
      id: 3,
      title: 'Corn Husks - Premium Quality',
      category: 'Husks',
      farmer: 'Mike Wilson',
      location: 'Iowa City, IA',
      quantity: '300 tons',
      price: '₹18,000',
      status: 'sold',
      posted: '2024-01-15',
      views: 67,
      inquiries: 15,
      description: 'Premium grade corn husks for packaging material production.'
    },
    {
      id: 4,
      title: 'Barley Straw Bundle',
      category: 'Straw',
      farmer: 'Sarah Davis',
      location: 'Portland, OR',
      quantity: '100 tons',
      price: '₹14,000',
      status: 'expired',
      posted: '2024-01-10',
      views: 12,
      inquiries: 2,
      description: 'Quality barley straw suitable for various industrial applications.'
    }
  ]);

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || listing.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-600';
      case 'pending':
        return 'bg-yellow-100 text-yellow-600';
      case 'sold':
        return 'bg-blue-100 text-blue-600';
      case 'expired':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'sold':
        return <IndianRupee className="w-4 h-4" />;
      case 'expired':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  // Selection handler
  const handleSelectListing = (id) => {
    setSelectedListings(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
    Swal.fire({
      icon: 'info',
      title: 'Selection Updated',
      text: 'Listing selection changed.',
      timer: 700,
      showConfirmButton: false
    });
  };

  // Bulk delete handler
  const handleBulkDelete = () => {
    if (selectedListings.length === 0) return;
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete ${selectedListings.length} selected listings? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#22c55e',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        setListings(prev => prev.filter(l => !selectedListings.includes(l.id)));
        setSelectedListings([]);
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Selected listings have been deleted.',
          timer: 1200,
          showConfirmButton: false
        });
      }
    });
  };

  // View handler (backdrop)
  const handleView = (listing) => {
    setSelectedListing(listing);
    setShowViewBackdrop(true);
  };

  // Edit handler (backdrop)
  const handleEdit = (listing) => {
    setSelectedListing(listing);
    setEditedStatus(listing.status);
    setShowEditBackdrop(true);
  };

  // Update listing status
  const handleUpdateListing = () => {
    const updatedListings = listings.map(l =>
      l.id === selectedListing.id ? { ...l, status: editedStatus } : l
    );
    setListings(updatedListings);
    setShowEditBackdrop(false);
    setSelectedListing(null);
    Swal.fire({
      icon: 'success',
      title: 'Updated!',
      text: `Listing status updated to "${editedStatus}".`,
      timer: 1200,
      showConfirmButton: false
    });
  };

  // Delete handler
  const handleDelete = (id) => {
    const listing = listings.find(l => l.id === id);
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete listing "${listing.title}"? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#22c55e',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        setListings(prev => prev.filter(l => l.id !== id));
        setSelectedListings(prev => prev.filter(lid => lid !== id));
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Listing has been deleted.',
          timer: 1200,
          showConfirmButton: false
        });
      }
    });
  };

  // Approve handler for pending listings
  const handleApprove = (listing) => {
    Swal.fire({
      title: 'Approve Listing?',
      text: `Do you want to approve "${listing.title}" and make it active?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#22c55e',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Approve',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        setListings(prev =>
          prev.map(l =>
            l.id === listing.id ? { ...l, status: 'active' } : l
          )
        );
        Swal.fire({
          icon: 'success',
          title: 'Approved!',
          text: `"${listing.title}" is now active.`,
          timer: 1200,
          showConfirmButton: false
        });
      }
    });
  };

  // Reject handler for pending listings
  const handleReject = (listing) => {
    Swal.fire({
      title: 'Reject Listing?',
      text: `Do you want to reject "${listing.title}"?`,
      icon: 'warning',
      input: 'textarea',
      inputLabel: 'Reason for rejection (will be emailed to the farmer)',
      inputPlaceholder: 'Type your reason here...',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#22c55e',
      confirmButtonText: 'Reject & Send Email',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        // Simulate sending email
        Swal.fire({
          icon: 'success',
          title: 'Rejected!',
          html: `Listing rejected.<br>Email sent to <b>${listing.farmer}</b>.<br><br><b>Reason:</b><br>${result.value}`,
          timer: 2000,
          showConfirmButton: false
        });
        setListings(prev =>
          prev.map(l =>
            l.id === listing.id ? { ...l, status: 'expired' } : l
          )
        );
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Listings Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and moderate all product listings</p>
        </div>
        <div className="flex space-x-3">
          <button
            className={`px-4 py-2 rounded-lg text-white transition-colors ${
              selectedListings.length === 0
                ? 'bg-green-500 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700'
            }`}
            onClick={handleBulkDelete}
            disabled={selectedListings.length === 0}
          >
            Bulk Actions
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Same as before */}
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-info" />
            </div>
            <div>
              <p className="text-2xl font-bold">{listings.length}</p>
              <p className="text-sm text-muted-foreground">Total Listings</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{listings.filter(l => l.status === 'active').length}</p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{listings.filter(l => l.status === 'pending').length}</p>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </div>
          </div>
        </div>
        <div className="bg-cbg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-info" />
            </div>
            <div>
              <p className="text-2xl font-bold">{listings.filter(l => l.status === 'sold').length}</p>
              <p className="text-sm text-muted-foreground">Sold</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="text"
            placeholder="Search listings by title, category, or farmer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-muted rounded-lg border-0 focus:ring-2 focus:ring-primary/20 focus:bg-background"
          />
        </div>
        <div className="flex items-center space-x-3">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-muted rounded-lg border-0 focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending Review</option>
            <option value="sold">Sold</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredListings.map((listing) => (
          <div key={listing.id} className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-soft transition-shadow">
            <div className="p-6 pb-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedListings.includes(listing.id)}
                    onChange={() => handleSelectListing(listing.id)}
                    className="accent-primary"
                  />
                  {getStatusIcon(listing.status)}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(listing.status)}`}>
                    {listing.status}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    className="text-green-600 hover:text-green-800 p-1 rounded transition-colors"
                    title="View Details"
                    onClick={() => handleView(listing)}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    className="text-yellow-600 hover:text-yellow-800 p-1 rounded transition-colors"
                    title="Edit"
                    onClick={() => handleEdit(listing)}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800 p-1 rounded transition-colors"
                    title="Delete"
                    onClick={() => handleDelete(listing.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{listing.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{listing.description}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium">{listing.category}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Quantity:</span>
                  <span className="font-medium">{listing.quantity}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Price:</span>
                  <span className="font-bold text-primary">{listing.price}</span>
                </div>
              </div>
              {/* REMOVE approve/reject buttons from card */}
            </div>
            <div className="px-6 py-4 bg-muted/30 border-t border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{listing.farmer}</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{listing.location}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>Posted: {new Date(listing.posted).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span>{listing.views} views</span>
                  <span>{listing.inquiries} inquiries</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View Backdrop */}
      {showViewBackdrop && selectedListing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-lg relative">
            {/* Close icon in top right */}
            <button
              onClick={() => setShowViewBackdrop(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
              title="Close"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold mb-4 text-green-800">Listing Details</h2>
            <p className="mb-2"><strong>Title:</strong> {selectedListing.title}</p>
            <p className="mb-2"><strong>Category:</strong> {selectedListing.category}</p>
            <p className="mb-2"><strong>Farmer:</strong> {selectedListing.farmer}</p>
            <p className="mb-2"><strong>Location:</strong> {selectedListing.location}</p>
            <p className="mb-2"><strong>Quantity:</strong> {selectedListing.quantity}</p>
            <p className="mb-2"><strong>Price:</strong> {selectedListing.price}</p>
            <p className="mb-2"><strong>Status:</strong> {selectedListing.status}</p>
            <p className="mb-2"><strong>Posted:</strong> {new Date(selectedListing.posted).toLocaleDateString()}</p>
            <p className="mb-4"><strong>Description:</strong> {selectedListing.description}</p>
            <div className="flex justify-end gap-2 mb-2">
              {/* Approve/Reject buttons ONLY in View Details */}
              {selectedListing.status === 'pending' && (
                <>
                  <button
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    onClick={() => {
                      setShowViewBackdrop(false);
                      handleApprove(selectedListing);
                    }}
                  >
                    Approve
                  </button>
                  <button
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    onClick={() => {
                      setShowViewBackdrop(false);
                      handleReject(selectedListing);
                    }}
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Backdrop */}
      {showEditBackdrop && selectedListing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-green-600">Edit Listing Status</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-muted-foreground mb-1">Status</label>
              <select
                value={editedStatus}
                onChange={(e) => setEditedStatus(e.target.value)}
                className="w-full px-4 py-2 bg-muted rounded-lg border-0 focus:ring-2 focus:ring-primary/20"
              >
                <option value="active">Active</option>
                <option value="pending">Pending Review</option>
                <option value="sold">Sold</option>
                <option value="expired">Expired</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowEditBackdrop(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateListing}
                className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}

      {filteredListings.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium text-foreground mb-2">No listings found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default ListingsPage;
