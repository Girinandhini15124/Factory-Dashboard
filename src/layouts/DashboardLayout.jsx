import React, { useState, useRef, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import AdminSidebar from "../components/Sidebar"; 
import { User, LogOut } from "lucide-react";

const DashboardLayout = ({ role = "admin" }) => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminToken");
    navigate("/login");
  };

  const handleViewAsUser = () => {
    navigate("/");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex min-h-screen font-sans">
      <AdminSidebar role={role} />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white shadow flex justify-between items-center px-6 sticky top-0 z-50">
          <h1 className="text-xl font-semibold"></h1>

          <div className="flex items-center gap-4">
            {/* Avatar Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center cursor-pointer"
              >
                AD
              </div>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white shadow-lg border rounded w-48 z-10">
                  <div className="px-4 py-2 border-b">
                    <p className="font-semibold">Admin User</p>
                    <p className="text-sm text-gray-500">admin@gmail.com</p>
                  </div>
                  <button
                    onClick={handleViewAsUser}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    View as User
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 bg-[#f5f5f5]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
