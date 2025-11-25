// src/pages/ManageBooking.js
import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import './Bookings.css';

const ManageBooking = () => {
  const BASE_URL = "http://localhost:7071/api/bookings";

  const owner = JSON.parse(localStorage.getItem("owner"));
  const ownerId = owner?.ownerId;

  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("upcoming");
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [entries, setEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const today = new Date().toISOString().split("T")[0];

  /* ---------------------------------------------------------
      INTERNAL CSS FOR THIS PAGE 
  --------------------------------------------------------- */
  const css = `
    .booking-header {
      background-color: #0F736B;
      border-radius: 10px;
      padding: 12px;
    }

    .booking-thead th {
      background-color: #0F736B !important;
      color: white !important;
    }

    .table-responsive-custom {
      width: 100%;
      overflow-x: auto;
    }
  `;

  useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = css;
    document.head.appendChild(styleTag);
    return () => document.head.removeChild(styleTag);
  }, []);

  // FETCH BOOKINGS
  useEffect(() => {
    if (!ownerId) return;

    fetch(`${BASE_URL}/owner/${ownerId}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const formatted = data.map((b) => ({
            id: b.bookingId,
            customer: "Customer",
            service: b.serviceId || "Unknown Service",
            date: b.bookingDate,
            time: "10:00 AM",
            staff: "Not Assigned",
            status: b.status || "Pending",
          }));
          setBookings(formatted);
        }
      })
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  // FILTERING
  const filteredBookings = bookings.filter((b) =>
    filter === "upcoming" ? b.date >= today : b.date < today
  );

  const searchedBookings = filteredBookings.filter(
    (b) =>
      b.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.service.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.staff.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // PAGINATION LOGIC
  const totalPages = Math.max(1, Math.ceil(searchedBookings.length / entries));
  const indexOfLast = currentPage * entries;
  const indexOfFirst = indexOfLast - entries;
  const currentBookings = searchedBookings.slice(indexOfFirst, indexOfLast);

  /* ---------------------------------------------------------
      ACTION HANDLERS
  --------------------------------------------------------- */
  const handleStatusChange = (id, status) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const handleAssignStaff = () => {
    if (!selectedStaff) return alert("Please select a staff member!");
    setBookings((prev) =>
      prev.map((b) =>
        b.id === selectedBooking.id ? { ...b, staff: selectedStaff } : b
      )
    );
    setShowAssignModal(false);
  };

  const handleReschedule = () => {
    if (!newDate || !newTime) return alert("Please select date & time!");
    setBookings((prev) =>
      prev.map((b) =>
        b.id === selectedBooking.id
          ? { ...b, date: newDate, time: newTime, status: "Rescheduled" }
          : b
      )
    );
    setShowRescheduleModal(false);
  };

  /* ---------------------------------------------------------
      UI SECTION
  --------------------------------------------------------- */
  return (
    <div className="container-fluid p-3">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4 booking-header">
        <h3 className="fw-bold text-white m-0">Manage Bookings</h3>
        <div className="booking-btn-group">
  <Button
    variant={filter === "upcoming" ? "light" : "outline-light"}
    className="booking-btn"
    onClick={() => setFilter("upcoming")}
  >
    Upcoming
  </Button>

  <Button
    variant={filter === "past" ? "light" : "outline-light"}
    className="booking-btn"
    onClick={() => setFilter("past")}
  >
    Past
  </Button>
</div>
      </div>

      {/* SEARCH + ENTRIES */}
      <div className="d-flex justify-content-between align-items-center mb-3 entries-row">
        <div className="d-flex align-items-center">
          <label className="me-2 text-secondary">Show</label>
          <Form.Select
            size="sm"
            className="entries-select"
            style={{ width: "80px" }}
            value={entries}
            onChange={(e) => {
              setEntries(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </Form.Select>
        </div>

        <Form.Control
          type="text"
          placeholder="Search..."
          size="sm"
          className="search-box"
          style={{ width: "200px" }}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* TABLE */}
      <div className="card shadow-sm border-0 rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive-custom">
            <table className="table table-bordered table-hover align-middle mb-0">

              <thead className="booking-thead">
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Staff</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {currentBookings.length > 0 ? (
                  currentBookings.map((b) => (
                    <tr key={b.id}>
                      <td>{b.id}</td>
                      <td>{b.customer}</td>
                      <td>{b.service}</td>
                      <td>{b.date}</td>
                      <td>{b.time}</td>
                      <td>{b.staff}</td>
                      <td>
                        <span
                          className={`badge ${
                            b.status === "Pending"
                              ? "bg-warning text-dark"
                              : b.status === "Accepted"
                              ? "bg-success"
                              : b.status === "Rejected"
                              ? "bg-danger"
                              : b.status === "Completed"
                              ? "bg-primary"
                              : "bg-info"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>

                      <td className="text-center">
                        {b.status === "Pending" && (
                          <>
                            <Button
                              variant="success"
                              size="sm"
                              className="me-2"
                              onClick={() => handleStatusChange(b.id, "Accepted")}
                            >
                              Accept
                            </Button>

                            <Button
                              variant="danger"
                              size="sm"
                              className="me-2"
                              onClick={() => handleStatusChange(b.id, "Rejected")}
                            >
                              Reject
                            </Button>
                          </>
                        )}

                        <Button
                          variant="info"
                          size="sm"
                          className="me-2"
                          onClick={() => {
                            setSelectedBooking(b);
                            setShowRescheduleModal(true);
                          }}
                        >
                          Reschedule
                        </Button>

                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setSelectedBooking(b);
                            setShowAssignModal(true);
                          }}
                        >
                          Assign
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center text-muted py-3">
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------
           PAGINATION — ALWAYS VISIBLE
      --------------------------------------------------------- */}
      <div className="d-flex justify-content-between align-items-center mt-3">

        <p className="text-secondary mb-0">
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </p>

        <ul className="pagination mb-0">

          {/* LEFT ARROW */}
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              «
            </button>
          </li>

          {/* RIGHT ARROW */}
          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button
              className="page-link"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              »
            </button>
          </li>

        </ul>
      </div>

      {/* ---------------------------------------------------------
          ASSIGN STAFF MODAL
      --------------------------------------------------------- */}
      <Modal show={showAssignModal} onHide={() => setShowAssignModal(false)}>
        <Modal.Header closeButton style={{ backgroundColor: "#0F736B", color: "white" }}>
          <Modal.Title>Assign Staff</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Select Staff</Form.Label>
            <Form.Select
              value={selectedStaff}
              onChange={(e) => setSelectedStaff(e.target.value)}
            >
              <option value="">-- Select --</option>
              <option value="Priya">Priya</option>
              <option value="Rahul">Rahul</option>
              <option value="Neha">Neha</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setShowAssignModal(false)}>
            Close
          </Button>
          <Button variant="success" onClick={handleAssignStaff}>
            Assign
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ---------------------------------------------------------
          RESCHEDULE MODAL
      --------------------------------------------------------- */}
      <Modal show={showRescheduleModal} onHide={() => setShowRescheduleModal(false)}>
        <Modal.Header closeButton style={{ backgroundColor: "#0F736B", color: "white" }}>
          <Modal.Title>Reschedule Booking</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>New Date</Form.Label>
              <Form.Control
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>New Time</Form.Label>
              <Form.Control
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setShowRescheduleModal(false)}>
            Close
          </Button>
          <Button variant="success" onClick={handleReschedule}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ManageBooking;
