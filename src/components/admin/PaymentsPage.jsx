import React, { useState } from 'react';
import Swal from 'sweetalert2';
import {
  CreditCard,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle,
  DollarSign,
  Calendar,
  User,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { IndianRupee } from "lucide-react";

const PaymentsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showBackdrop, setShowBackdrop] = useState(false);
  const [showDownloadBackdrop, setShowDownloadBackdrop] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const [payments] = useState([
    {
      id: 'TXN001',
      type: 'commission',
      amount: '₹1,250',
      status: 'completed',
      date: '2024-01-30',
      payer: 'EcoPaper Mills',
      payee: 'Green Bridge Platform',
      method: 'Bank Transfer',
      description: 'Commission from wheat straw purchase',
      transactionFee: '₹25'
    },
    {
      id: 'TXN002',
      type: 'payment',
      amount: '₹15,000',
      status: 'pending',
      date: '2024-01-29',
      payer: 'BioChem Solutions',
      payee: 'John Smith',
      method: 'UPI',
      description: 'Payment for corn husks - 200kg',
      transactionFee: '₹0'
    },
    {
      id: 'TXN003',
      type: 'refund',
      amount: '₹8,500',
      status: 'processing',
      date: '2024-01-28',
      payer: 'Green Bridge Platform',
      payee: 'GreenTech Industries',
      method: 'Bank Transfer',
      description: 'Refund for cancelled order #ORD456',
      transactionFee: '₹0'
    },
    {
      id: 'TXN004',
      type: 'payment',
      amount: '₹22,000',
      status: 'completed',
      date: '2024-01-27',
      payer: 'EcoPaper Mills',
      payee: 'Mary Johnson',
      method: 'NEFT',
      description: 'Payment for rice hulls - 300kg',
      transactionFee: '₹50'
    },
    {
      id: 'TXN005',
      type: 'commission',
      amount: '₹880',
      status: 'failed',
      date: '2024-01-26',
      payer: 'BioFuel Corp',
      payee: 'Green Bridge Platform',
      method: 'Credit Card',
      description: 'Commission from barley straw purchase',
      transactionFee: '₹18'
    }
  ]);

  const [paymentStats] = useState({
    totalVolume: '₹2,45,892',
    totalTransactions: 1247,
    successRate: '96.8%',
    avgTransactionValue: '₹197'
  });

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.payer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.payee.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || payment.status === filterStatus;

    // Filter only factory-farmer transactions
    const isFactory = (name) =>
      name.includes("Mills") || name.includes("Solutions") || name.includes("Corp") || name.includes("Industries");

    const isFarmer = (name) =>
      /^[A-Z][a-z]+\s[A-Z][a-z]+$/.test(name); // Assumes farmer is a full name like "John Smith"

    const isFarmerFactoryTransaction =
      (isFactory(payment.payer) && isFarmer(payment.payee)) ||
      (isFactory(payment.payee) && isFarmer(payment.payer));

    return matchesSearch && matchesFilter && isFarmerFactoryTransaction;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 text-success';
      case 'pending':
        return 'bg-warning/10 text-warning';
      case 'processing':
        return 'bg-info/10 text-info';
      case 'failed':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'processing':
        return <Clock className="w-4 h-4" />;
      case 'failed':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <CreditCard className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'payment':
        return 'bg-primary/10 text-primary';
      case 'commission':
        return 'bg-success/10 text-success';
      case 'refund':
        return 'bg-warning/10 text-warning';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  // View Backdrop
  const handleViewDetails = (payment) => {
    setSelectedPayment(payment);
    setShowBackdrop(true);
  };

  // Download Backdrop
  const handleDownloadReceipt = (payment) => {
    setSelectedPayment(payment);
    setShowDownloadBackdrop(true);
    // Add actual download logic if needed
  };

  // SweetAlert for filter change
  const handleFilterChange = (e) => {
    setFilterStatus(e.target.value);
    Swal.fire({
      icon: 'info',
      title: 'Filter Applied',
      text: `Showing "${e.target.value}" payments.`,
      timer: 1000,
      showConfirmButton: false
    });
  };

  // SweetAlert for search
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    if (e.target.value.trim() !== '') {
      Swal.fire({
        icon: 'info',
        title: 'Searching',
        text: `Searching for "${e.target.value}"`,
        timer: 800,
        showConfirmButton: false
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Payment Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage all platform transactions</p>
        </div>
        {/* <div className="flex space-x-3">
          <button
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            onClick={() => Swal.fire('Info', 'Approve Pending feature coming soon!', 'info')}
          >
            Approve Pending
          </button>
        </div> */}
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{paymentStats.totalVolume}</p>
              <p className="text-sm text-muted-foreground">Total Volume</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-info" />
            </div>
            <div>
              <p className="text-2xl font-bold">{paymentStats.totalTransactions}</p>
              <p className="text-sm text-muted-foreground">Total Transactions</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{paymentStats.successRate}</p>
              <p className="text-sm text-muted-foreground">Success Rate</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{paymentStats.avgTransactionValue}</p>
              <p className="text-sm text-muted-foreground">Avg Transaction</p>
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
            placeholder="Search by transaction ID, payer, or payee..."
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
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white p-6 rounded-2xl" style={{ boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.5)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-medium text-foreground">Transaction</th>
                <th className="text-left p-4 font-medium text-foreground">Amount</th>
                <th className="text-left p-4 font-medium text-foreground">Parties</th>
                <th className="text-left p-4 font-medium text-foreground">Method</th>
                <th className="text-left p-4 font-medium text-foreground">Status</th>
                <th className="text-left p-4 font-medium text-foreground">Date</th>
                <th className="text-left p-4 font-medium text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="border-t border-border hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-foreground">{payment.id}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getTypeColor(payment.type)}`}>
                          {payment.type}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">{payment.description}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-bold text-foreground">{payment.amount}</p>
                      {payment.transactionFee !== '₹0' && (
                        <p className="text-xs text-muted-foreground">Fee: {payment.transactionFee}</p>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm">
                        <User className="w-3 h-3 text-muted-foreground" />
                        <span className="font-medium">From: {payment.payer}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <ArrowDownRight className="w-3 h-3 text-muted-foreground" />
                        <span>To: {payment.payee}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{payment.method}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(payment.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(payment.status)}`}>
                        {payment.status}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      <span>{new Date(payment.date).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button
                        className="text-green-600 hover:text-green-800 p-1 rounded transition-colors"
                        title="View Details"
                        onClick={() => handleViewDetails(payment)}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        className="text-blue-600 hover:text-blue-800 p-1 rounded transition-colors"
                        title="Download Receipt"
                        onClick={() => handleDownloadReceipt(payment)}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPayments.length === 0 && (
          <div className="text-center py-12">
            <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium text-foreground mb-2">No payments found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* View Backdrop */}
      {showBackdrop && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-green-800">Payment Details</h2>
            <p className="mb-2"><strong>Transaction ID:</strong> {selectedPayment.id}</p>
            <p className="mb-2"><strong>Type:</strong> {selectedPayment.type}</p>
            <p className="mb-2"><strong>Amount:</strong> {selectedPayment.amount}</p>
            <p className="mb-2"><strong>Status:</strong> {selectedPayment.status}</p>
            <p className="mb-2"><strong>Date:</strong> {new Date(selectedPayment.date).toLocaleDateString()}</p>
            <p className="mb-2"><strong>Payer:</strong> {selectedPayment.payer}</p>
            <p className="mb-2"><strong>Payee:</strong> {selectedPayment.payee}</p>
            <p className="mb-2"><strong>Method:</strong> {selectedPayment.method}</p>
            <p className="mb-2"><strong>Description:</strong> {selectedPayment.description}</p>
            <p className="mb-4"><strong>Transaction Fee:</strong> {selectedPayment.transactionFee}</p>
            <button onClick={() => setShowBackdrop(false)} className="mt-4 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Download Backdrop */}
      {showDownloadBackdrop && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-lg flex flex-col items-center">
            <CheckCircle className="w-12 h-12 text-green-600 mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-green-800">Receipt Downloaded</h2>
            <p className="mb-4 text-center">Receipt for <strong>{selectedPayment.id}</strong> has been downloaded.</p>
            <button onClick={() => setShowDownloadBackdrop(false)} className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentsPage;
