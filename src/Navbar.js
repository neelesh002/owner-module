// src/Navbar.js
import React, { useState } from "react";
import "./Navbar.css";
import {
  User,
  ChevronDown,
  ChevronUp,
  LogOut,
  Bell,
  Settings,
  Menu,
  X
} from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Navbar({ isSidebarOpen, setIsSidebarOpen }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header
      className="navbar"
      style={{
        paddingLeft: "60px",
        paddingRight: "0",
        height: "70px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "all 0.3s ease",
        marginLeft: "3px",
        position: "relative",
        top: 0,
        background: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >

      {/* ⭐ MOBILE SIDEBAR TOGGLE BUTTON INSIDE NAVBAR (FIXED FOREVER) */}
      <button
        className="sidebar-toggle-btn"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
       style={{
   position: "absolute",
   left: "10px",
   top: "15px",
   width: "42px",
   height: "42px",
   borderRadius: "10px",
   background: "#0F766E",
   border: "none",
   alignItems: "center",
   justifyContent: "center",
   zIndex: 9999,
   cursor: "pointer",
}}

      >
        {isSidebarOpen ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
      </button>

      <div className="navbar-left">
        <h3>
          Welcome, <span>Salon Luxe</span>
        </h3>
      </div>

      <div className="navbar-right">
        {/* 🔔 Notification Bell */}
        <NavLink to="/notifications" className="notification-bell">
          <Bell size={22} className="bell-icon" />
          <span className="notification-dot"></span>
        </NavLink>

        {/* 👤 Profile */}
        <div className="profile-container" style={{ position: "relative" }}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="profile-btn"
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="profile-img"
            />
            {isProfileOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {isProfileOpen && (
            <div
              className="profile-dropdown"
              style={{
                position: "absolute",
                right: 0,
                top: "60px",
                background: "white",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                borderRadius: "10px",
                padding: "10px",
                zIndex: 10000,
              }}
            >
              <NavLink to="/profile" className="dropdown-link">
                <User size={16} /> View Profile
              </NavLink>
              <NavLink to="/settings" className="dropdown-link">
                <Settings size={16} /> Settings
              </NavLink>
              <NavLink to="/login" className="dropdown-link">
                <LogOut size={18} /> Logout
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
