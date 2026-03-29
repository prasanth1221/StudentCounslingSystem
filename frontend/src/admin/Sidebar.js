// src/Sidebar.js
import React, { useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { Menu, X, BarChart, Settings, Users, UserPlus, LogOut } from "lucide-react";

import Dashboard from "./Dashboard";
import User from "./User";
import AddForm from './AddForm';
// import Reports from "./Reports";
// import SettingsPage from "./Settings";

const Sidebar = () => {
  const { id } = useParams(); // Get the 'id' from the URL
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { path: "/admin/Dashboard", label: "Dashboard", icon: BarChart },
    { path: "/admin/AddForm", label: "AddForm", icon: UserPlus },
    { path: "/admin/user", label: "Users", icon: Users },
    { path: "/admin/reports", label: "Reports", icon: BarChart },
    { path: "/admin/settings", label: "Settings", icon: Settings },
  ];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row" style={{ height: "100vh" }}>
      {/* Mobile Header */}
      <div className="lg:hidden bg-[#2c3e50] text-white p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Admin Dashboard</h1>
        <button onClick={toggleSidebar} className="p-2 rounded-md hover:bg-[#34495e] transition-colors">
          {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform lg:relative lg:translate-x-0
          w-64 bg-[#2c3e50] p-6 transition-transform duration-300 ease-in-out z-30
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:flex lg:flex-col lg:justify-between lg:static lg:translate-x-0`}
      >
        {/* Sidebar Header - Desktop */}
        <div className="hidden lg:block mb-8">
          <h2 className="text-2xl font-bold text-white">Admin Dashboard</h2>
        </div>

        {/* Navigation */}
        <nav className="flex-1">
          <ul className="space-y-4">
            {navItems.map(({ path, label, icon: Icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 p-2 rounded-lg transition-colors ${
                      isActive
                        ? "text-[#f39c12] bg-[#34495e]"
                        : "text-gray-300 hover:text-[#f39c12] hover:bg-[#34495e]"
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <button
          onClick={() => {
            localStorage.removeItem("role");
            window.location.href = "/";
          }}
          className="mt-8 w-full flex items-center justify-center space-x-2 bg-[#e74c3c] hover:bg-[#c0392b] text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 lg:p-8 p-4" style={{ overflow: "auto" }}>
        {/* Render the correct component based on the `id` */}
        {id === "Dashboard" && <Dashboard />}
        {id === "user" && <User />}
        {id === "AddForm" && <AddForm />}
        {/* {id === "reports" && <Reports />}
        {id === "settings" && <SettingsPage />} */}
      </div>
    </div>
  );
};

export default Sidebar;
