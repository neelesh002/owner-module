import React, { useState } from "react";
import "./Settings.css";

export default function Settings() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    const owner = JSON.parse(localStorage.getItem("owner"));
    if (!owner || !owner.ownerId) {
      setMessage("❌ Unable to fetch your account details. Please log in again.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("❌ New passwords do not match!");
      return;
    }

    if (newPassword.length < 6) {
      setMessage("⚠️ Password should be at least 6 characters long.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:7071/api/owner/${owner.ownerId}/change-password`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ oldPassword, newPassword }),
        }
      );

      if (response.ok) {
        setMessage("✅ Password updated successfully!");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        const errorText = await response.text();
        setMessage(`❌ ${errorText || "Failed to update password."}`);
      }
    } catch (err) {
      console.error("Password change error:", err);
      setMessage("❌ Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-page">
      
      {/* REMOVED THE ACCOUNT SETTINGS HEADING */}

      <div className="settings-card">
        <h3>Change Password</h3>

        <form onSubmit={handlePasswordChange}>
          <div className="form-group">
            <label>Old Password</label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Enter old password"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="save-btn" disabled={loading}>
            {loading ? "Updating..." : "Save Changes"}
          </button>

          {message && <p className="message">{message}</p>}
        </form>
      </div>
    </div>
  );
}
