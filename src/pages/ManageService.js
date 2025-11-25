import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function ManageService() {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showEntries, setShowEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("view");
  const [selectedService, setSelectedService] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  const owner = JSON.parse(localStorage.getItem("owner"));

  // ✅ Fetch services
  useEffect(() => {
    if (!owner) return;

    fetch(`http://localhost:7071/api/services/owner/${owner.ownerId}`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((s) => ({
          id: s.serviceId,
          name: s.serviceName,
          type: s.serviceType,
          price: s.price,
          discount: s.discount,
          time: s.serviceTime,
          location: s.location,
          opening: s.openingTime,
          image: s.imageUrl,
        }));
        setServices(formatted);
      })
      .catch((err) => console.error("Fetch services error:", err));
  }, []);

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLast = currentPage * showEntries;
  const indexOfFirst = indexOfLast - showEntries;
  const currentData = filteredServices.slice(indexOfFirst, indexOfLast);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await fetch(`http://localhost:7071/api/services/delete/${id}`, {
          method: "DELETE",
        });
        setServices(services.filter((s) => s.id !== id));
        alert("✅ Service deleted!");
      } catch (err) {
        console.error(err);
        alert("❌ Failed to delete service.");
      }
    }
  };

  const handleAction = (type, service) => {
    setModalType(type);
    setSelectedService(service);
    setFormErrors({});
    setShowModal(true);
  };

  const handleValidation = (name, value) => {
    let error = "";
    if (name === "time" && !/^[0-9a-zA-Z\s]+$/.test(value)) {
      error = "Service Time can contain only letters and numbers (e.g., 30min, 1hr)";
    }
    if (["name", "location"].includes(name) && !/^[A-Za-z\s]+$/.test(value)) {
      error = "Only letters allowed.";
    }
    if (["price", "discount"].includes(name) && !/^\d*$/.test(value)) {
      error = "Only digits allowed.";
    }
    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const updated = {};
    const form = e.target;
    for (let [key, value] of new FormData(form).entries()) {
      updated[key] = value.trim();
    }

    const updatedService = {
      serviceName: updated.name,
      serviceType: updated.type,
      price: parseFloat(updated.price),
      discount: parseFloat(updated.discount) || 0,
      serviceTime: updated.time,
      location: updated.location,
      openingTime: updated.opening,
      ownerId: owner.ownerId,
      imageUrl: selectedService.image,
    };

    try {
      await fetch(`http://localhost:7071/api/services/update/${selectedService.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedService),
      });

      setServices(
        services.map((s) =>
          s.id === selectedService.id ? { ...s, ...updatedService, id: s.id } : s
        )
      );
      setShowModal(false);
      alert("✅ Service updated!");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to update service.");
    }
  };

  const serviceTypes = ["Hair", "Skin", "Nails", "Massage", "Makeup", "Beard", "Spa"];

  return (
    <div className="container-fluid mt-4">
      <style>{`
        .card {
          border-radius: 14px;
          overflow: hidden;
        }

        .card-header {
          background-color: #0F756D !important;
          border-top-left-radius: 14px !important;
          border-top-right-radius: 14px !important;
        }

        /* Table styles */
        .table-container {
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
        }

        .table {
          width: 100%;
          min-width: 900px;
          border-collapse: collapse;
        }

        .table th, .table td {
          vertical-align: middle !important;
          font-size: 0.95rem;
          white-space: nowrap;
        }

        .table thead th {
          background-color: #0F756D;
          color: #fff;
        }

        .table img {
          border-radius: 8px;
          object-fit: cover;
        }

        .btn-sm {
          padding: 5px 8px;
          font-size: 0.85rem;
        }
      `}</style>

      <div className="card shadow border-0">
        <div className="card-header text-white fw-bold fs-5 d-flex justify-content-between align-items-center flex-wrap">
          <span>Manage Services</span>
          <Form className="d-flex" style={{ width: "250px" }}>
            <Form.Control
              type="text"
              placeholder="Search service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Form>
        </div>

        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
            <div>
              <label className="me-2 fw-semibold">Show</label>
              <select
                className="form-select d-inline-block w-auto"
                value={showEntries}
                onChange={(e) => {
                  setShowEntries(parseInt(e.target.value));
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
          <div className="table-container">
            <table className="table table-bordered align-middle text-center">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Service Name</th>
                  <th>Type</th>
                  <th>Price (₹)</th>
                  <th>Discount (%)</th>
                  <th>Service Time</th>
                  <th>Location</th>
                  <th>Opening Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((service) => (
                    <tr key={service.id}>
                      <td>{service.id}</td>
                      <td>
                        <img
                          src={service.image || "https://via.placeholder.com/60"}
                          width="60"
                          height="60"
                          alt=""
                        />
                      </td>
                      <td>{service.name}</td>
                      <td>{service.type}</td>
                      <td>{service.price}</td>
                      <td>{service.discount}</td>
                      <td>{service.time}</td>
                      <td>{service.location}</td>
                      <td>{service.opening}</td>
                      <td>
                        <div className="d-flex flex-column align-items-center gap-2">
                          <button
                            className="btn btn-outline-success btn-sm w-75"
                            onClick={() => handleAction("view", service)}
                          >
                            <FaEye />
                          </button>
                          <button
                            className="btn btn-outline-primary btn-sm w-75"
                            onClick={() => handleAction("edit", service)}
                          >
                            <FaEdit />
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm w-75"
                            onClick={() => handleDelete(service.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10">No services found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ⭐ PAGINATION (Only Added) */}
          <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap">

            {/* Page Info */}
            <span className="fw-light">
              Page {currentPage} of {Math.ceil(filteredServices.length / showEntries) || 1}
            </span>

            {/* Pagination Buttons */}
            <ul className="pagination pagination-sm mt-2">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  «
                </button>
              </li>

              {[...Array(Math.ceil(filteredServices.length / showEntries))].map((_, i) => (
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
                  currentPage === Math.ceil(filteredServices.length / showEntries)
                    ? "disabled"
                    : ""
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
        <Modal.Header closeButton style={{ backgroundColor: "#0F756D", color: "white" }}>
          <Modal.Title>
            {modalType === "view" ? "View Service Details" : "Edit Service"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedService && modalType === "view" && (
            <div className="text-center">
              <img
                src={selectedService.image}
                className="rounded mb-3"
                width="100%"
                alt=""
              />
              <p><strong>Service Name:</strong> {selectedService.name}</p>
              <p><strong>Type:</strong> {selectedService.type}</p>
              <p><strong>Price:</strong> ₹{selectedService.price}</p>
              <p><strong>Discount:</strong> {selectedService.discount}%</p>
              <p><strong>Time:</strong> {selectedService.time}</p>
              <p><strong>Location:</strong> {selectedService.location}</p>
              <p><strong>Opening Time:</strong> {selectedService.opening}</p>
            </div>
          )}

          {selectedService && modalType === "edit" && (
            <Form onSubmit={handleEditSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Service Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  defaultValue={selectedService.name}
                  onChange={(e) => handleValidation("name", e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Service Type</Form.Label>
                <Form.Select
                  name="type"
                  defaultValue={selectedService.type}
                  onChange={(e) => handleValidation("type", e.target.value)}
                  required
                >
                  <option value="">-- Select Service Type --</option>
                  {serviceTypes.map((t, i) => (
                    <option key={i} value={t}>
                      {t}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Price (₹)</Form.Label>
                <Form.Control
                  type="text"
                  name="price"
                  defaultValue={selectedService.price}
                  onChange={(e) => handleValidation("price", e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Discount (%)</Form.Label>
                <Form.Control
                  type="text"
                  name="discount"
                  defaultValue={selectedService.discount}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Service Time</Form.Label>
                <Form.Control
                  type="text"
                  name="time"
                  defaultValue={selectedService.time}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Location</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  defaultValue={selectedService.location}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Opening Time</Form.Label>
                <Form.Control
                  type="time"
                  name="opening"
                  defaultValue={selectedService.opening}
                  required
                />
              </Form.Group>

              <Button variant="success" type="submit" className="w-100">
                Save Changes
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}
