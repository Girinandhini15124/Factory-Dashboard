import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Plus,
  List,
  MessageSquare,
  User,
  Settings,
  Users,
  BarChart3,
  Package,
  ClipboardList,
  CreditCard,
  Bell,
  Flag,
  Factory,
  LogOut
} from 'lucide-react';


const Sidebar = ({ role, isOpen, onClose }) => {
  const location = useLocation();

  const getMenuItems = () => {
    const baseItems = [
      {
        name: 'Dashboard',
        path: `/${role}/dashboard`,
        icon: LayoutDashboard,
      },
      {
        name: 'Profile',
        path: `/${role}/profile`,
        icon: User,
      },
    ];

    if (role === 'farmer') {
      return [
        ...baseItems.slice(0, 1),
        {
          name: 'Create Listing',
          path: '/farmer/create-listing',
          icon: Plus,
        },
        {
          name: 'My Listings',
          path: '/farmer/listings',
          icon: List,
        },
        {
          name: 'Offers Received',
          path: '/farmer/offers',
          icon: MessageSquare,
        },
        ...baseItems.slice(1),
      ];
    }

    if (role === 'factory') {
      return [
        ...baseItems.slice(0, 1),
        {
          name: 'Browse Products',
          path: '/listings',
          icon: Package,
        },
        {
          name: 'My Offers',
          path: '/factory/offers',
          icon: MessageSquare,
        },
        {
          name: 'Contacted Farmers',
          path: '/factory/contacts',
          icon: Users,
        },
        ...baseItems.slice(1),
      ];
    }

    if (role === 'admin') {
      return [
        { section: 'MAIN' },
        {
          name: 'Dashboard',
          path: '/admin/dashboard',
          icon: LayoutDashboard,
        },
        {
          name: 'Users',
          path: '/admin/users',
          icon: Users,
        },
        {
          name: 'Listings',
          path: '/admin/listings',
          icon: Package,
        },
        {
          name: 'Factories',
          path: '/admin/factories',
          icon: Factory,
        },
        {
          name: 'Payments',
          path: '/admin/payments',
          icon: CreditCard,
        },
  
      ];
    }

    return baseItems;
  };

  const menuItems = getMenuItems();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="text-lg font-semibold text-gray-900">
                {role.charAt(0).toUpperCase() + role.slice(1)} Panel
              </span>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item, index) =>
              item.section ? (
                <p
                  key={`section-${index}`}
                  className="text-xs text-gray-400 font-semibold uppercase px-4 mt-4"
                >
                  {item.section}
                </p>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-green-50 text-green-700 border-l-4 border-green-500'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-green-600'
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 ${
                      location.pathname === item.path
                        ? 'text-green-600'
                        : 'text-gray-500'
                    }`}
                  />
                  <span>{item.name}</span>
                </Link>
              )
            )}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
