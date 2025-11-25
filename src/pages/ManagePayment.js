// src/pages/ManagePayments.js
import React, { useState, useEffect } from "react";
import { Modal, Form } from "react-bootstrap";
import { FaEye, FaTrash } from "react-icons/fa";

export default function ManagePayments() {
  const BASE_URL = "http://localhost:7071/api/payments";

  const [payments, setPayments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showEntries, setShowEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Fetch payments
  useEffect(() => {
    fetch(BASE_URL)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setPayments(data);
        else setPayments([]);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // Search + Pagination
  const filteredPayments = payments.filter((p) =>
    p.customerName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / showEntries));
  const indexOfLast = currentPage * showEntries;
  const indexOfFirst = indexOfLast - showEntries;
  const currentData = filteredPayments.slice(indexOfFirst, indexOfLast);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleView = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this payment record?")) {
      fetch(`${BASE_URL}/${id}`, { method: "DELETE" })
        .then(() => setPayments((prev) => prev.filter((p) => p.id !== id)))
        .catch((err) => console.error("Delete failed:", err));
    }
  };

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow border-0">

        {/* Header */}
        <div
          className="card-header text-white fw-bold fs-5 d-flex justify-content-between align-items-center"
          style={{ backgroundColor: "#0F736B" }}
        >
          <span>Manage Payments</span>

          <Form className="d-flex" style={{ width: "250px" }}>
            <Form.Control
              type="text"
              placeholder="Search customer..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Form>
        </div>

        <div className="card-body">
          {/* Show entries */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <label className="me-2 fw-semibold">Show</label>
              <select
                className="form-select d-inline-block w-auto"
                value={showEntries}
                onChange={(e) => {
                  setShowEntries(parseInt(e.target.value, 10));
                  setCurrentPage(1);
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
              <span className="ms-2">entries</span>
            </div>
          </div>

          {/* Table */}
          <div className="table-responsive">
            <table className="table table-bordered align-middle text-center">

              {/* ⭐ Custom theme header (REPLACED table-dark) */}
              <thead>
                <tr>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>ID</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Booking ID</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Customer</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Service</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Amount (₹)</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Method</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Status</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Date</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.bookingId}</td>
                      <td>{p.customerName}</td>
                      <td>{p.service}</td>
                      <td>{p.amount}</td>
                      <td>{p.method}</td>
                      <td>
                        <span
                          className={`badge ${
                            p.status === "Paid"
                              ? "bg-success"
                              : p.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-danger"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td>{p.date}</td>
                      <td>
                        <button
                          className="btn btn-outline-success btn-sm me-2"
                          onClick={() => handleView(p)}
                        >
                          <FaEye />
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(p.id)}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-muted">
                      No matching payments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">

  {/* Page Text */}
  <div className="text-muted small">
    Page {currentPage} of {totalPages}
  </div>

  {/* Arrow Buttons Only */}
  <ul className="pagination pagination-sm mb-0">

    {/* Prev Arrow */}
    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
      <button
        className="page-link"
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        &laquo;
      </button>
    </li>

    {/* Next Arrow */}
    <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
      <button
        className="page-link"
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        &raquo;
      </button>
    </li>

  </ul>
</div>

        </div>
      </div>

      {/* View Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#0F736B", color: "white" }}>
          <Modal.Title>Payment Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPayment && (
            <>
              <p><strong>ID:</strong> {selectedPayment.id}</p>
              <p><strong>Booking ID:</strong> {selectedPayment.bookingId}</p>
              <p><strong>Customer:</strong> {selectedPayment.customerName}</p>
              <p><strong>Service:</strong> {selectedPayment.service}</p>
              <p><strong>Amount:</strong> ₹{selectedPayment.amount}</p>
              <p><strong>Method:</strong> {selectedPayment.method}</p>
              <p><strong>Status:</strong> {selectedPayment.status}</p>
              <p><strong>Date:</strong> {selectedPayment.date}</p>
            </>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}
