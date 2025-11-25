import React, { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function ManageStaff() {
  const BASE_URL = "http://localhost:7071/api/staff";

  const [searchTerm, setSearchTerm] = useState("");
  const [showEntries, setShowEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("view");
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [calculatedHours, setCalculatedHours] = useState("");

  const [staffs, setStaffs] = useState([]);

  // Load staff
  useEffect(() => {
    fetch(`${BASE_URL}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setStaffs(data);
        } else {
          setStaffs([]);
        }
      })
      .catch((err) => console.error("Error loading staff:", err));
  }, []);

  // Filter
  const filteredStaffs = Array.isArray(staffs)
    ? staffs.filter((staff) =>
        staff.name?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  // Pagination
  const indexOfLast = currentPage * showEntries;
  const indexOfFirst = indexOfLast - showEntries;
  const currentData = filteredStaffs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredStaffs.length / showEntries);

  // Delete Staff
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this staff member?"))
      return;

    try {
      const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });

      if (!res.ok) throw new Error("Delete failed");

      setStaffs(staffs.filter((s) => s.id !== id));
      alert("✅ Staff deleted successfully!");
    } catch (err) {
      alert("❌ Failed to delete staff");
    }
  };

  const handleAction = (type, staff) => {
    setModalType(type);
    setSelectedStaff(staff);
    setFormErrors({});
    setShowModal(true);

    if (staff) {
      setStartTime(staff.shiftStart || "");
      setEndTime(staff.shiftEnd || "");
      setCalculatedHours(staff.workingHours || "");
    }
  };

  const calculateHours = (start, end) => {
    if (start && end) {
      const [sH, sM] = start.split(":").map(Number);
      const [eH, eM] = end.split(":").map(Number);
      let diff = eH * 60 + eM - (sH * 60 + sM);
      setCalculatedHours(diff > 0 ? Math.floor(diff / 60).toString() : "");
    }
  };

  const handleValidation = (name, value) => {
    let error = "";

    if (["name", "branch", "role"].includes(name) && !/^[A-Za-z\s]+$/.test(value))
      error = "Only letters allowed.";

    if (name === "phone" && !/^[0-9]{10}$/.test(value))
      error = "Phone must be 10 digits.";

    if (name === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))
      error = "Invalid email format.";

    if (["leaves", "workingHours"].includes(name) && !/^\d+$/.test(value))
      error = "Only numbers allowed.";

    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Edit submit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const updatedStaff = {
      ...selectedStaff,
      name: form.get("name"),
      role: form.get("role"),
      phone: form.get("phone"),
      email: form.get("email"),
      branch: form.get("branch"),
      shiftStart: startTime,
      shiftEnd: endTime,
      workingHours: calculatedHours,
      leaves: parseInt(form.get("leaves")),
      joiningDate: form.get("joiningDate"),
    };

    try {
      const res = await fetch(`${BASE_URL}/${selectedStaff.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStaff),
      });

      if (!res.ok) throw new Error("Update failed");

      setStaffs(
        staffs.map((s) => (s.id === selectedStaff.id ? updatedStaff : s))
      );

      setShowModal(false);
      alert("✅ Staff updated successfully!");
    } catch {
      alert("❌ Failed to update staff");
    }
  };

  return (
    <div className="container-fluid mt-4">

      {/* ⭐ Force override Bootstrap header color */}
      <style>
        {`
          .custom-thead th {
            background-color: rgb(13, 93, 88) !important;
            color: white !important;
          }
        `}
      </style>

      <div className="card shadow border-0">
        <div
          className="card-header text-white fw-bold fs-5 d-flex justify-content-between align-items-center"
          style={{ backgroundColor: "#0d5d58" }}
        >
          <span>Manage Staff</span>

          <Form style={{ width: "250px" }}>
            <Form.Control
              type="text"
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Form>
        </div>

        <div className="card-body">

          {/* Show Entries Dropdown */}
          <div className="d-flex justify-content-between mb-3">
            <div className="d-flex align-items-center gap-2">
              <label className="fw-semibold">Show</label>
              <select
                className="form-select form-select-sm"
                style={{ width: "80px" }}
                value={showEntries}
                onChange={(e) => {
                  setShowEntries(Number(e.target.value));
                  setCurrentPage(1);
                }}
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
              <label className="fw-light">entries</label>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-bordered text-center align-middle">
              <thead className="custom-thead">
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Branch</th>
                  <th>Shift</th>
                  <th>Hours</th>
                  <th>Leaves</th>
                  <th>Joining</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((staff) => (
                    <tr key={staff.id}>
                      <td>{staff.id}</td>
                      <td>
                        <img
                          src={staff.imageUrl}
                          alt={staff.name}
                          width="60"
                          height="60"
                          className="rounded"
                        />
                      </td>
                      <td>{staff.name}</td>
                      <td>{staff.role}</td>
                      <td>{staff.phone}</td>
                      <td>{staff.email}</td>
                      <td>{staff.branch}</td>
                      <td>
                        {staff.shiftStart} - {staff.shiftEnd}
                      </td>
                      <td>{staff.workingHours}</td>
                      <td>{staff.leaves}</td>
                      <td>{staff.joiningDate}</td>
                      <td>
                        <div className="d-flex flex-column gap-2">
                          <button
                            className="btn btn-outline-success btn-sm"
                            onClick={() => handleAction("view", staff)}
                          >
                            <FaEye />
                          </button>

                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => handleAction("edit", staff)}
                          >
                            <FaEdit />
                          </button>

                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(staff.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="12" className="text-muted">
                      No staff found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span>
              Page {currentPage} of {totalPages || 1}
            </span>

            <ul className="pagination pagination-sm">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  «
                </button>
              </li>

              {[...Array(totalPages)].map((_, i) => (
                <li
                  key={i}
                  className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  »
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#198754", color: "white" }}>
          <Modal.Title>
            {modalType === "view" ? "View Staff Details" : "Edit Staff Details"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedStaff && modalType === "view" && (
            <>
              <img
                src={selectedStaff.imageUrl}
                alt={selectedStaff.name}
                width="100%"
                className="rounded mb-3"
              />
              <p><b>Name:</b> {selectedStaff.name}</p>
              <p><b>Role:</b> {selectedStaff.role}</p>
              <p><b>Phone:</b> {selectedStaff.phone}</p>
              <p><b>Email:</b> {selectedStaff.email}</p>
              <p><b>Branch:</b> {selectedStaff.branch}</p>
              <p><b>Shift:</b> {selectedStaff.shiftStart} - {selectedStaff.shiftEnd}</p>
              <p><b>Hours:</b> {selectedStaff.workingHours}</p>
            </>
          )}

          {selectedStaff && modalType === "edit" && (
            <Form onSubmit={handleEditSubmit}>

              <Form.Group className="mb-2">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  name="name"
                  defaultValue={selectedStaff.name}
                  onChange={(e) => handleValidation("name", e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Role</Form.Label>
                <Form.Control
                  name="role"
                  defaultValue={selectedStaff.role}
                  onChange={(e) => handleValidation("role", e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  name="phone"
                  defaultValue={selectedStaff.phone}
                  onChange={(e) => handleValidation("phone", e.target.value)}
                  required
                />
                {formErrors.phone && (
                  <small className="text-danger">{formErrors.phone}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  name="email"
                  defaultValue={selectedStaff.email}
                  onChange={(e) => handleValidation("email", e.target.value)}
                  required
                />
                {formErrors.email && (
                  <small className="text-danger">{formErrors.email}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Branch</Form.Label>
                <Form.Control
                  name="branch"
                  defaultValue={selectedStaff.branch}
                  onChange={(e) => handleValidation("branch", e.target.value)}
                  required
                />
                {formErrors.branch && (
                  <small className="text-danger">{formErrors.branch}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-2 d-flex gap-3">
                <div className="w-50">
                  <Form.Label>Start Time</Form.Label>
                  <Form.Control
                    type="time"
                    value={startTime}
                    onChange={(e) => {
                      setStartTime(e.target.value);
                      calculateHours(e.target.value, endTime);
                    }}
                    required
                  />
                </div>

                <div className="w-50">
                  <Form.Label>End Time</Form.Label>
                  <Form.Control
                    type="time"
                    value={endTime}
                    onChange={(e) => {
                      setEndTime(e.target.value);
                      calculateHours(startTime, e.target.value);
                    }}
                    required
                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Working Hours</Form.Label>
                <Form.Control name="workingHours" value={calculatedHours} readOnly />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Leaves</Form.Label>
                <Form.Control
                  name="leaves"
                  defaultValue={selectedStaff.leaves}
                  onChange={(e) => handleValidation("leaves", e.target.value)}
                  required
                />
                {formErrors.leaves && (
                  <small className="text-danger">{formErrors.leaves}</small>
                )}
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Joining Date</Form.Label>
                <Form.Control
                  type="date"
                  name="joiningDate"
                  defaultValue={selectedStaff.joiningDate}
                  required
                />
              </Form.Group>

              <Button type="submit" className="w-100" variant="success">
                Save Changes
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}
