import React, { useState } from 'react';
import Swal from 'sweetalert2'; // Add this import
import {
  Search,
  Filter,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  UserCheck,
  UserX,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

const UsersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showBackdrop, setShowBackdrop] = useState(false);
  const [showEditBackdrop, setShowEditBackdrop] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editedStatus, setEditedStatus] = useState('');

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@farm.com',
      phone: '+1 (555) 123-4567',
      location: 'Sacramento, CA',
      type: 'farmer',
      status: 'active',
      joinDate: '2024-01-15',
      lastActive: '2 hours ago',
      verified: true,
      totalListings: 15,
      successfulSales: 42,
      address: '123 Farm Road, Sacramento, CA',
      profilePhoto: 'https://via.placeholder.com/150'
    },
    {
      id: 2,
      name: 'EcoPaper Mills',
      email: 'contact@ecopaper.com',
      phone: '+1 (555) 987-6543',
      location: 'Portland, OR',
      type: 'factory',
      status: 'active',
      joinDate: '2024-01-10',
      lastActive: '1 day ago',
      verified: true,
      totalOrders: 28,
      successfulPurchases: 156,
      address: '456 Industry Lane, Portland, OR',
      profilePhoto: 'https://via.placeholder.com/150'
    },
    {
      id: 3,
      name: 'Mary Johnson',
      email: 'mary.j@greentech.com',
      phone: '+1 (555) 456-7890',
      location: 'Austin, TX',
      type: 'farmer',
      status: 'pending',
      joinDate: '2024-01-18',
      lastActive: '5 hours ago',
      verified: false,
      totalListings: 3,
      successfulSales: 0,
      address: '789 Green Way, Austin, TX',
      profilePhoto: 'https://via.placeholder.com/150'
    },
    {
      id: 4,
      name: 'BioChem Solutions',
      email: 'admin@biochem.com',
      phone: '+1 (555) 321-9876',
      location: 'Denver, CO',
      type: 'factory',
      status: 'suspended',
      joinDate: '2024-01-05',
      lastActive: '1 week ago',
      verified: true,
      totalOrders: 45,
      successfulPurchases: 203,
      address: '321 Lab Street, Denver, CO',
      profilePhoto: 'https://via.placeholder.com/150'
    }
  ]);

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterType === 'all' || user.type === filterType || user.status === filterType;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-600';
      case 'pending':
        return 'bg-yellow-100 text-yellow-600';
      case 'suspended':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'farmer':
        return <User className="w-4 h-4" />;
      case 'factory':
        return <Shield className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setShowBackdrop(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setEditedStatus(user.status);
    setShowEditBackdrop(true);
  };

  const handleUpdateUser = () => {
    const updatedUsers = users.map(u =>
      u.id === selectedUser.id ? { ...u, status: editedStatus } : u
    );
    setUsers(updatedUsers);
    setShowEditBackdrop(false);
    setSelectedUser(null);
  };

  // Delete user handler with SweetAlert
  const handleDeleteUser = (user) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete user "${user.name}"? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#22c55e',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        setUsers(users.filter(u => u.id !== user.id));
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'User has been deleted.',
          timer: 1200,
          showConfirmButton: false
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Users Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage all platform users</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            icon: <User className="w-5 h-5 text-blue-500" />,
            label: 'Total Users',
            value: users.length,
            bg: 'bg-blue-100'
          },
          {
            icon: <UserCheck className="w-5 h-5 text-green-600" />,
            label: 'Active Users',
            value: users.filter(u => u.status === 'active').length,
            bg: 'bg-green-100'
          },
          {
            icon: <Calendar className="w-5 h-5 text-yellow-600" />,
            label: 'Pending Review',
            value: users.filter(u => u.status === 'pending').length,
            bg: 'bg-yellow-100'
          },
          {
            icon: <UserX className="w-5 h-5 text-red-600" />,
            label: 'Suspended',
            value: users.filter(u => u.status === 'suspended').length,
            bg: 'bg-red-100'
          }
        ].map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 ${card.bg} rounded-lg flex items-center justify-center`}>
                {card.icon}
              </div>
              <div>
                <p className="text-2xl font-bold">{card.value}</p>
                <p className="text-sm text-muted-foreground">{card.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-muted rounded-lg border-0 focus:ring-2 focus:ring-primary/20 focus:bg-background"
          />
        </div>
        <div className="flex items-center space-x-3">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 bg-muted rounded-lg border-0 focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All Users</option>
            <option value="farmer">Farmers</option>
            <option value="factory">Factories</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4">User</th>
                <th className="text-left p-4">Contact</th>
                <th className="text-left p-4">Type</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Activity</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} className="border-t hover:bg-muted/30">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-primary font-medium">{user.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{user.location}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-3 h-3 text-muted-foreground" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-3 h-3 text-muted-foreground" />
                        <span>{user.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 capitalize">
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(user.type)}
                      <span>{user.type}</span>
                      {user.verified && (
                        <div className="w-4 h-4 bg-green-600 rounded-full flex items-center justify-center">
                          <UserCheck className="w-2 h-2 text-white" />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm">
                    <p className="font-medium">Last: {user.lastActive}</p>
                    <p className="text-muted-foreground">Joined: {new Date(user.joinDate).toLocaleDateString()}</p>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button onClick={() => handleViewDetails(user)} className="text-green-600 hover:text-green-800">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleEditUser(user)} className="text-yellow-600 hover:text-yellow-800">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2">No users found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* View Backdrop */}
      {showBackdrop && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-green-800">User Details</h2>
            <div className="flex justify-center mb-4">
              <img
                src={selectedUser.profilePhoto}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-black shadow-[0_0_15px_3px_rgba(34,197,94,0.6)]"
              />
            </div>
            <p className="mb-2"><strong>Name:</strong> {selectedUser.name}</p>
            <p className="mb-2"><strong>Email:</strong> {selectedUser.email}</p>
            <p className="mb-2"><strong>Phone:</strong> {selectedUser.phone}</p>
            <p className="mb-2"><strong>Type:</strong> {selectedUser.type}</p>
            <p className="mb-2"><strong>Location:</strong> {selectedUser.location}</p>
            <p className="mb-2"><strong>Address:</strong> {selectedUser.address}</p>
            <p className="mb-4"><strong>Joined:</strong> {selectedUser.joinDate}</p>
            <button onClick={() => setShowBackdrop(false)} className="mt-4 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Edit Backdrop */}
      {showEditBackdrop && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-green-500">Edit User</h2>
            <label className="block mb-2 font-medium">Status</label>
            <select
              value={editedStatus}
              onChange={(e) => setEditedStatus(e.target.value)}
              className="w-full px-4 py-2 mb-4 border rounded-lg"
            >
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
            <div className="flex justify-end space-x-2">
              <button onClick={() => setShowEditBackdrop(false)} className="px-4 py-2 bg-gray-300 rounded-xl hover:bg-gray-400">Cancel</button>
              <button onClick={handleUpdateUser} className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600">Update</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
