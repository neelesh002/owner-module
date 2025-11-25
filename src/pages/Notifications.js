import React, { useState, useEffect } from "react";
import "./Notifications.css";

export default function Notifications() {
  const [entries, setEntries] = useState(5);
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [currentPage, setCurrentPage] = useState(1); // ⭐ NEW

  const owner = JSON.parse(localStorage.getItem("owner"));

  // ✅ Load notifications from backend
  useEffect(() => {
    if (!owner) return;

    fetch(`http://localhost:7071/api/notifications/receiver/${owner.ownerId}`)
      .then((res) => res.json())
      .then((data) => setNotifications(data))
      .catch((err) => console.error("❌ Error loading notifications:", err));
  }, []);

  // ✅ Filter by search text
  const filtered = notifications.filter((n) =>
    n.message?.toLowerCase().includes(search.toLowerCase())
  );

  // ⭐ PAGINATION LOGIC
  const totalPages = Math.ceil(filtered.length / entries) || 1;
  const indexOfLast = currentPage * entries;
  const indexOfFirst = indexOfLast - entries;

  // ⭐ Current page notifications
  const currentNotifications = filtered.slice(indexOfFirst, indexOfLast);

  // ⭐ Auto reset page when search or entries change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, entries]);

  // ✅ Accept Notification
  const handleAccept = async (id) => {
    try {
      await fetch(`http://localhost:7071/api/notifications/${id}/read`, {
        method: "PUT",
      });

      setNotifications(
        notifications.map((n) =>
          n.notificationId === id ? { ...n, readStatus: true } : n
        )
      );

      alert("✅ Marked as read");
    } catch (e) {
      alert("❌ Failed to update");
    }
  };

  // ✅ Reject Notification
  const handleReject = async (id) => {
    try {
      await fetch(`http://localhost:7071/api/notifications/${id}`, {
        method: "DELETE",
      });

      setNotifications(notifications.filter((n) => n.notificationId !== id));
      alert("❌ Notification removed");
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div className="notification-container">
      <div className="notification-card">

        {/* Header */}
        <div className="notification-header">
          <h2>Manage Notifications</h2>
          <input
            type="text"
            placeholder="Search notification..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Controls */}
        <div className="notification-controls">
          <span>
            Show{" "}
            <select
              value={entries}
              onChange={(e) => setEntries(Number(e.target.value))}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>{" "}
            entries
          </span>
        </div>

        {/* Table */}
        <div className="notification-table-wrapper">
          <table className="notification-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Message</th>
                <th>Type</th>
                <th>Sent Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {currentNotifications.length > 0 ? (
                currentNotifications.map((n) => (
                  <tr key={n.notificationId}>
                    <td>{n.notificationId}</td>
                    <td>{n.message}</td>
                    <td>{n.type}</td>
                    <td>{new Date(n.sentTime).toLocaleString()}</td>
                    <td>
                      <span
                        className={`status ${
                          n.readStatus ? "accepted" : "pending"
                        }`}
                      >
                        {n.readStatus ? "Read" : "Unread"}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        {!n.readStatus && (
                          <button
                            className="accept-btn"
                            onClick={() => handleAccept(n.notificationId)}
                          >
                            Accept
                          </button>
                        )}

                        <button
                          className="reject-btn"
                          onClick={() => handleReject(n.notificationId)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-data">
                    No notifications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ⭐ FOOTER WITH CORRECT PAGINATION */}
        <div className="notification-footer">

          {/* Page Text */}
          <p>
            Page <strong>{currentPage}</strong> of{" "}
            <strong>{totalPages}</strong>
          </p>

          {/* Arrows */}
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              {"«"}
            </button>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              {"»"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
