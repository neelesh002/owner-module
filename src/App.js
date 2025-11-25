import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Services from "./pages/Services";
import Bookings from "./pages/Bookings";
import Staff from "./pages/Staff";
import Subscription from "./pages/Subscription";
import Notifications from "./pages/Notifications";
import Feedback from "./pages/Feedback";
import Profile from "./pages/Profile";
import Footer from "./pages/Footer";
import ManageStaff from "./pages/ManageStaff";
import AddStaff from "./pages/AddStaff";
import AddService from "./pages/AddService";
import ManageService from "./pages/ManageService";
import ManagePayment from "./pages/ManagePayment";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Register from "./pages/Register";

import "./Dashboard.css";

export default function App() {
  
  // ⭐ MOVE SIDEBAR STATE TO APP (GLOBAL CONTROL)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard Layout */}
        <Route
          path="/*"
          element={
            <div className="dashboard">

              {/* ⭐ SIDEBAR NOW RECEIVES STATE FROM APP */}
              <Sidebar 
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
              />

              <div className="main-content">

                {/* ⭐ NAVBAR NOW CONTROLS SIDEBAR */}
                <Navbar 
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />

                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<AnalyticsDashboard />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/add-service" element={<AddService />} />
                  <Route path="/manage-services" element={<ManageService />} />
                  <Route path="/staff" element={<Staff />} />
                  <Route path="/add-staff" element={<AddStaff />} />
                  <Route path="/manage-staff" element={<ManageStaff />} />
                  <Route path="/bookings" element={<Bookings />} />
                  <Route path="/subscription" element={<Subscription />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/feedback" element={<Feedback />} />
                  <Route path="/payment" element={<ManagePayment />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>

                <Footer />
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
