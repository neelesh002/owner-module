// src/pages/ManageFeedback.js
import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";

export default function ManageFeedback() {
  const BASE_URL = "http://localhost:7071/api/feedback";

  const [feedbackData, setFeedbackData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(5);
  const [showModal, setShowModal] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [responseText, setResponseText] = useState("");

  // Fetch feedback data
  useEffect(() => {
    fetch(BASE_URL)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setFeedbackData(data);
        else if (data && typeof data === "object") setFeedbackData([data]);
        else setFeedbackData([]);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // Submit response
  const handleSubmitResponse = () => {
    if (!selectedFeedback) return;
    if (responseText.trim() === "") {
      alert("Please enter a response!");
      return;
    }

    fetch(`${BASE_URL}/${selectedFeedback.id}/response`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ response: responseText }),
    })
      .then((res) => res.json())
      .then((updatedFeedback) => {
        alert("Response sent successfully!");
        setFeedbackData((prev) =>
          prev.map((f) => (f.id === updatedFeedback.id ? updatedFeedback : f))
        );
        setShowModal(false);
      })
      .catch(() => alert("Error sending response"));
  };

  // Search + Pagination logic
  const filteredFeedback = feedbackData.filter((f) =>
    f.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const records = filteredFeedback.slice(firstIndex, lastIndex);

  // Always keep at least 1 page
  const nPages = Math.max(1, Math.ceil(filteredFeedback.length / recordsPerPage));

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < nPages) setCurrentPage(currentPage + 1);
  };

  const handleRespond = (feedback) => {
    setSelectedFeedback(feedback);
    setResponseText("");
    setShowModal(true);
  };

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow border-0">

        {/* HEADER */}
        <div
          className="card-header text-white fw-bold fs-5 d-flex justify-content-between align-items-center"
          style={{ backgroundColor: "#0F736B" }}
        >
          <span>Customer Feedback</span>

          <Form className="d-flex" style={{ width: "250px" }}>
            <Form.Control
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Form>
        </div>

        {/* TABLE */}
        <div className="card-body">
          <div className="table-responsive">
            <Table bordered hover className="align-middle text-center">

              {/* FIXED HEADER COLOR */}
              <thead>
                <tr>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>#</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Customer Name</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Rating</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Comment</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Date</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Response</th>
                  <th style={{ backgroundColor: "#0F736B", color: "white" }}>Action</th>
                </tr>
              </thead>

              <tbody>
                {records.length > 0 ? (
                  records.map((item, index) => (
                    <tr key={item.id}>
                      <td>{firstIndex + index + 1}</td>
                      <td>{item.name}</td>
                      <td>{"⭐".repeat(item.rating || 0)}</td>
                      <td style={{ maxWidth: "400px" }}>{item.comment}</td>
                      <td>{item.date}</td>
                      <td>{item.response || "No response yet"}</td>
                      <td>
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => handleRespond(item)}
                        >
                          Respond
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-muted">
                      No feedback found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>

          {/* PAGINATION */}
          <div className="d-flex justify-content-between align-items-center mt-3">

            <p className="text-secondary mb-0">
              Page <strong>{currentPage}</strong> of <strong>{nPages}</strong>
            </p>

            <ul className="pagination mb-0">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  disabled={currentPage === 1}
                  onClick={handlePrev}
                >
                  «
                </button>
              </li>

              <li className={`page-item ${currentPage === nPages ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  disabled={currentPage === nPages}
                  onClick={handleNext}
                >
                  »
                </button>
              </li>
            </ul>

          </div>
        </div>
      </div>

      {/* RESPOND MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#0F736B", color: "white" }}>
          <Modal.Title>
            Respond to {selectedFeedback ? selectedFeedback.name : ""}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p className="fw-semibold text-muted">
            <strong>Feedback:</strong> {selectedFeedback?.comment}
          </p>

          <Form>
            <Form.Group>
              <Form.Label>Your Response</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Write your response..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSubmitResponse}>
            Send Reply
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
