import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from "./layouts/DashboardLayout";
import UsersPage from "./components/admin/UsersPage";
import FactoriesPage from "./components/admin/FactoriesPage";
import PaymentsPage from "./components/admin/PaymentsPage";
import ListingsPage from './components/admin/ListingsPage';

// You can add other routes below as needed
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import Listings from './pages/Listings';
import FactoryDashboard from './pages/FactoryDashboard';
import FarmerDashboard from './pages/FarmerDashboard';
import CreateListing from './pages/CreateListing';
import Register from './pages/Register'; // or correct path
import Login from './pages/Login';



const App = () => {
  return (
    <Router>
      <Routes>
        {/* Admin Dashboard Layout */}
        <Route path="/admin" element={<DashboardLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="factories" element={<FactoriesPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="listings" element={<ListingsPage />} />

        </Route>

        {/* Other non-admin routes */}
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/factory/dashboard" element={<FactoryDashboard />} />
        <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
        <Route path="/farmer/create-listing" element={<CreateListing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />   
      </Routes>
    </Router>
  );
};

export default App;
