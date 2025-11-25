import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./pages/Sidebar.css";
import {
  LayoutDashboard,
  Scissors,
  CalendarCheck,
  Users,
  CreditCard,
  Bell,
  MessageCircle,
  LogOut,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
} from "lucide-react";

export default function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [isStaffOpen, setIsStaffOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      {/* 🖤 Dim Overlay when Sidebar Opens */}
      <div
        className={`sidebar-overlay ${isSidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
      ></div>

      {/* 🧭 Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="logo-area">
          <Scissors size={30} color="#fff" />
          <h2 className="logo">Salon Dashboard</h2>
        </div>

        <nav>
          <NavLink to="/dashboard" onClick={closeSidebar}>
            <LayoutDashboard size={18} /> <span>Dashboard</span>
          </NavLink>

          {/* SERVICES */}
          <div className="sidebar-dropdown-container">
            <button
              onClick={() => setIsServiceOpen(!isServiceOpen)}
              className="sidebar-dropdown-toggle"
            >
              <div className="flex items-center gap-2">
                <Scissors size={18} /> <span>Services</span>
              </div>
              {isServiceOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {isServiceOpen && (
              <div className="sidebar-dropdown-menu">
                <NavLink to="/add-service" onClick={closeSidebar}>➕ Add Service</NavLink>
                <NavLink to="/manage-services" onClick={closeSidebar}>👥 Manage Services</NavLink>
              </div>
            )}
          </div>

          {/* STAFF */}
          <div className="sidebar-dropdown-container">
            <button
              onClick={() => setIsStaffOpen(!isStaffOpen)}
              className="sidebar-dropdown-toggle"
            >
              <div className="flex items-center gap-2">
                <Users size={18} /> <span>Staff</span>
              </div>
              {isStaffOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {isStaffOpen && (
              <div className="sidebar-dropdown-menu">
                <NavLink to="/add-staff" onClick={closeSidebar}>👤 Add Staff</NavLink>
                <NavLink to="/manage-staff" onClick={closeSidebar}>🧾 Manage Staff</NavLink>
              </div>
            )}
          </div>

          <NavLink to="/bookings" onClick={closeSidebar}>
            <CalendarCheck size={18} /> <span>Bookings</span>
          </NavLink>

          <NavLink to="/subscription" onClick={closeSidebar}>
            <CreditCard size={18} /> <span>Subscription</span>
          </NavLink>

          <NavLink to="/notifications" onClick={closeSidebar}>
            <Bell size={18} /> <span>Notifications</span>
          </NavLink>

          <NavLink to="/feedback" onClick={closeSidebar}>
            <MessageCircle size={18} /> <span>Feedback</span>
          </NavLink>

          <div className="logout-section">
            <NavLink to="/Payment" onClick={closeSidebar}>
              <MessageCircle size={18} /> <span>Payment</span>
            </NavLink>

            <NavLink to="/login" onClick={closeSidebar}>
              <LogOut size={18} /> <span>Logout</span>
            </NavLink>
          </div>
        </nav>
      </aside>
    </>
  );
}

