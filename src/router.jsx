import React from 'react';

import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';


import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import FarmerListings from './pages/FarmerListings';
import FarmerOffers from './pages/FarmerOffers';
import FactoryDashboard from './pages/FactoryDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CreateListing from './pages/CreateListing';
import Listings from './pages/Listings';
import ProductDetails from './pages/ProductDetails';
import Profile from './pages/Profile';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />,
      },
      {
        path: 'listings',
        element: <Listings />,
      },
      {
        path: 'product/:id',
        element: <ProductDetails />,
      },
    ],
  },
  {
    path: '/farmer',
    element: <DashboardLayout role="farmer" />,
    children: [
      {
        path: 'dashboard',
        element: <FarmerDashboard />,
      },
      {
        path: 'listings',
        element: <FarmerListings />,
      },
      {
        path: 'offers',
        element: <FarmerOffers />,
      },
      {
        path: 'create-listing',
        element: <CreateListing />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
    ],
  },
  {
    path: '/factory',
    element: <DashboardLayout role="factory" />,
    children: [
      {
        path: 'dashboard',
        element: <FactoryDashboard />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
    ],
  },
  {
    path: '/admin',
    element: <DashboardLayout role="admin" />,
    children: [
      {
        path: 'dashboard',
        element: <AdminDashboard />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
    ],
  },
]);