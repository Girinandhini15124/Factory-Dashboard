import React, { useState } from 'react';
import Swal from 'sweetalert2';
import {
  Search,
  Filter,
  Building2,
  MapPin,
  Calendar,
  Package,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
  Mail,
  Phone,
  Shield,
  TrendingUp
} from 'lucide-react';

const FactoriesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [factories, setFactories] = useState([
    {
      id: 1,
      name: 'EcoPaper Mills',
      email: 'contact@ecopaper.com',
      phone: '+1 (555) 987-6543',
      location: 'Portland, OR',
      industry: 'Paper Manufacturing',
      status: 'verified',
      registeredDate: '2024-01-10',
      lastActive: '1 day ago',
      totalOrders: 28,
      successfulPurchases: 156,
      rating: 4.8,
      specialization: ['Paper Products', 'Cardboard', 'Packaging'],
      certifications: ['ISO 14001', 'FSC Certified']
    },
    {
      id: 2,
      name: 'BioChem Solutions',
      email: 'admin@biochem.com',
      phone: '+1 (555) 321-9876',
      location: 'Denver, CO',
      industry: 'Biochemical Processing',
      status: 'pending',
      registeredDate: '2024-01-18',
      lastActive: '2 hours ago',
      totalOrders: 0,
      successfulPurchases: 0,
      rating: 0,
      specialization: ['Biofuels', 'Organic Chemicals', 'Fertilizers'],
      certifications: ['EPA Certified']
    },
    {
      id: 3,
      name: 'GreenTech Industries',
      email: 'info@greentech.com',
      phone: '+1 (555) 444-5555',
      location: 'Seattle, WA',
      industry: 'Sustainable Materials',
      status: 'verified',
      registeredDate: '2024-01-05',
      lastActive: '3 hours ago',
      totalOrders: 45,
      successfulPurchases: 203,
      rating: 4.6,
      specialization: ['Bio-plastics', 'Composite Materials', 'Insulation'],
      certifications: ['LEED Certified', 'Carbon Neutral']
    },
    {
      id: 4,
      name: 'BioFuel Corp',
      email: 'operations@biofuel.com',
      phone: '+1 (555) 777-8888',
      location: 'Austin, TX',
      industry: 'Energy Production',
      status: 'suspended',
      registeredDate: '2024-01-01',
      lastActive: '1 week ago',
      totalOrders: 12,
      successfulPurchases: 67,
      rating: 3.9,
      specialization: ['Biomass Energy', 'Ethanol', 'Pellets'],
      certifications: ['RFS Certified']
    }
  ]);
  const [showBackdrop, setShowBackdrop] = useState(false);
  const [showEditBackdrop, setShowEditBackdrop] = useState(false);
  const [selectedFactory, setSelectedFactory] = useState(null);
  const [editedStatus, setEditedStatus] = useState('');

  const filteredFactories = factories.filter(factory => {
    const matchesSearch = factory.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      factory.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      factory.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || factory.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-600';
      case 'pending':
        return 'bg-yellow-100 text-yellow-600';
      case 'suspended':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'suspended':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Building2 className="w-4 h-4" />;
    }
  };

  // View Backdrop
  const handleViewDetails = (factory) => {
    setSelectedFactory(factory);
    setShowBackdrop(true);
  };

  // Edit Backdrop
  const handleEditFactory = (factory) => {
    setSelectedFactory(factory);
    setEditedStatus(factory.status);
    setShowEditBackdrop(true);
  };

  const handleUpdateFactory = () => {
    const updatedFactories = factories.map(f =>
      f.id === selectedFactory.id ? { ...f, status: editedStatus } : f
    );
    setFactories(updatedFactories);
    setShowEditBackdrop(false);
    setSelectedFactory(null);
    Swal.fire({
      icon: 'success',
      title: 'Updated!',
      text: `Factory status updated to "${editedStatus}".`,
      timer: 1200,
      showConfirmButton: false
    });
  };

  // Delete handler with SweetAlert
  const handleDeleteFactory = (factory) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete factory "${factory.name}"? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#22c55e',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        setFactories(factories.filter(f => f.id !== factory.id));
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Factory has been deleted.',
          timer: 1200,
          showConfirmButton: false
        });
      }
    });
  };

  // Filter change
  const handleFilterChange = (e) => setFilterStatus(e.target.value);

  // Search change
  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Factory Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage registered factories</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-info" />
            </div>
            <div>
              <p className="text-2xl font-bold">{factories.length}</p>
              <p className="text-sm text-muted-foreground">Total Factories</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{factories.filter(f => f.status === 'verified').length}</p>
              <p className="text-sm text-muted-foreground">Verified</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{factories.filter(f => f.status === 'pending').length}</p>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{factories.reduce((acc, f) => acc + f.totalOrders, 0)}</p>
              <p className="text-sm text-muted-foreground">Total Orders</p>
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
            placeholder="Search factories by name, industry, or location..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 bg-muted rounded-lg border-0 focus:ring-2 focus:ring-primary/20 focus:bg-background"
          />
        </div>
        <div className="flex items-center space-x-3">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select
            value={filterStatus}
            onChange={handleFilterChange}
            className="px-4 py-2 bg-muted rounded-lg border-0 focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All Status</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending Review</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Factories Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredFactories.map((factory) => (
          <div key={factory.id} className="bg-white rounded-2xl border border-border p-6 hover:shadow-soft transition-shadow">
            {/* Factory Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{factory.name}</h3>
                  <p className="text-sm text-muted-foreground">{factory.industry}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  {getStatusIcon(factory.status)}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(factory.status)}`}>
                    {factory.status}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <button className="text-green-600 hover:text-green-800 p-1 rounded transition-colors" title="View Details"
                    onClick={() => handleViewDetails(factory)}>
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-yellow-600 hover:text-yellow-800 p-1 rounded transition-colors" title="Edit"
                    onClick={() => handleEditFactory(factory)}>
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="text-red-600 hover:text-red-800 p-1 rounded transition-colors" title="Delete"
                    onClick={() => handleDeleteFactory(factory)}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{factory.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{factory.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{factory.location}</span>
              </div>
            </div>

            {/* Specialization */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-foreground mb-2">Specialization</h4>
              <div className="flex flex-wrap gap-1">
                {factory.specialization.map((spec, index) => (
                  <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-lg">
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">{factory.totalOrders}</p>
                <p className="text-xs text-muted-foreground">Total Orders</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">{factory.successfulPurchases}</p>
                <p className="text-xs text-muted-foreground">Purchases</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">{factory.rating || 'N/A'}</p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-foreground mb-2">Certifications</h4>
              <div className="flex flex-wrap gap-1">
                {factory.certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-1 px-2 py-1 bg-success/10 text-success text-xs rounded-lg">
                    <Shield className="w-3 h-3" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>Registered: {new Date(factory.registeredDate).toLocaleDateString()}</span>
              </div>
              <span>Last active: {factory.lastActive}</span>
            </div>
          </div>
        ))}
      </div>

      {/* View Backdrop */}
      {showBackdrop && selectedFactory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-green-800">Factory Details</h2>
            <p className="mb-2"><strong>Name:</strong> {selectedFactory.name}</p>
            <p className="mb-2"><strong>Industry:</strong> {selectedFactory.industry}</p>
            <p className="mb-2"><strong>Email:</strong> {selectedFactory.email}</p>
            <p className="mb-2"><strong>Phone:</strong> {selectedFactory.phone}</p>
            <p className="mb-2"><strong>Location:</strong> {selectedFactory.location}</p>
            <p className="mb-2"><strong>Status:</strong> {selectedFactory.status}</p>
            <p className="mb-2"><strong>Registered:</strong> {new Date(selectedFactory.registeredDate).toLocaleDateString()}</p>
            <p className="mb-2"><strong>Specialization:</strong> {selectedFactory.specialization.join(', ')}</p>
            <p className="mb-4"><strong>Certifications:</strong> {selectedFactory.certifications.join(', ')}</p>
            <button onClick={() => setShowBackdrop(false)} className="mt-4 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Edit Backdrop */}
      {showEditBackdrop && selectedFactory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-green-500">Edit Factory</h2>
            <label className="block mb-2 font-medium">Status</label>
            <select
              value={editedStatus}
              onChange={(e) => setEditedStatus(e.target.value)}
              className="w-full px-4 py-2 mb-4 border rounded-lg"
            >
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
            <div className="flex justify-end space-x-2">
              <button onClick={() => setShowEditBackdrop(false)} className="px-4 py-2 bg-gray-300 rounded-xl hover:bg-gray-400">Cancel</button>
              <button onClick={handleUpdateFactory} className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600">Update</button>
            </div>
          </div>
        </div>
      )}

      {filteredFactories.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium text-foreground mb-2">No factories found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default FactoriesPage;