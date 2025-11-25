import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AddService() {
  const [formData, setFormData] = useState({
    serviceName: "",
    serviceType: "",
    price: "",
    discount: "",
    serviceTime: "",
    location: "",
    openingTime: "",
    image: null,
  });

  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);

  const owner = JSON.parse(localStorage.getItem("owner"));

  // VALIDATION PATTERNS
  const onlyLetters = /^[A-Za-z\s]+$/;
  const onlyNumbers = /^[0-9]+$/;
  const timePattern = /^[0-9\s]*(min|mins|hr|hrs|hour|hours)?$/i;
  const locationPattern = /^[A-Za-z0-9\s,.-]+$/;

  // MAIN FIELD VALIDATION FUNCTION
  const validateField = (name, value) => {
    let errorMsg = "";

    switch (name) {
      case "serviceName":
        if (!value.trim()) errorMsg = "Service name is required.";
        else if (!onlyLetters.test(value))
          errorMsg = "Only letters allowed.";
        break;

      case "serviceType":
        if (!value.trim()) errorMsg = "Please select service type.";
        break;

      case "price":
        if (!value.trim()) errorMsg = "Price is required.";
        else if (!onlyNumbers.test(value))
          errorMsg = "Price must contain only digits.";
        break;

      case "discount":
        if (value && !onlyNumbers.test(value))
          errorMsg = "Discount must contain only digits.";
        break;

      case "serviceTime":
        if (!value.trim()) errorMsg = "Service time is required.";
        else if (!timePattern.test(value))
          errorMsg = "Format example: 30 min, 45min, 1 hr";
        break;

      case "location":
        if (!value.trim()) errorMsg = "Location is required.";
        else if (!locationPattern.test(value))
          errorMsg =
            "Location can include letters, numbers, spaces, comma, dot, hyphen.";
        break;

      case "openingTime":
        if (!value.trim()) errorMsg = "Opening time is required.";
        break;

      case "image":
        if (!value) errorMsg = "Please upload an image.";
        break;

      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  // HANDLE INPUT CHANGE WITH RESTRICTIONS
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    // Image Upload
    if (name === "image" && files.length > 0) {
      const file = files[0];
      setFormData({ ...formData, image: file });
      setPreview(URL.createObjectURL(file));
      validateField(name, file);
      return;
    }

    // Prevent typing letters in numeric fields
    if (name === "price" || name === "discount") {
      if (!/^[0-9]*$/.test(value)) return; // Block invalid characters
    }

    // Service Time allow only letters/numbers
    if (name === "serviceTime") {
      if (!/^[0-9a-zA-Z\s]*$/.test(value)) return;
    }

    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  // FULL FORM VALIDATION BEFORE SUBMIT
  const validateForm = () => {
    let valid = true;
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      const value = formData[key];
      validateField(key, value);

      if (!value) {
        newErrors[key] = "This field is required.";
        valid = false;
      }
    });

    if (!formData.image) {
      newErrors.image = "Please upload an image.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  // SUBMIT HANDLER
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!owner) {
      alert("User not logged in. Please login again.");
      return;
    }

    try {
      const sendData = new FormData();

      Object.keys(formData).forEach((key) => {
        sendData.append(key, formData[key]);
      });

      sendData.append("ownerId", owner.ownerId);

      const res = await fetch("http://localhost:7071/api/services/add", {
        method: "POST",
        body: sendData,
      });

      if (!res.ok) {
        const text = await res.text();
        alert("❌ Failed: " + text);
        return;
      }

      alert("✅ Service added successfully!");

      // RESET FORM
      setFormData({
        serviceName: "",
        serviceType: "",
        price: "",
        discount: "",
        serviceTime: "",
        location: "",
        openingTime: "",
        image: null,
      });

      setPreview(null);
      setErrors({});
    } catch (error) {
      alert("❌ Network Error");
      console.error("Add Service Error:", error);
    }
  };

  // SERVICE TYPE LIST
  const serviceTypes = [
    "Hair Cut",
    "Facial",
    "Beard Trim",
    "Massage",
    "Spa",
    "Makeup",
    "Nail Art",
    "Waxing",
    "Threading",
  ];

  return (
    <div className="container add-service-container">
      <style>{`
        .add-service-container {
          max-width: 900px;
          margin: 30px auto;
          padding: 20px;
          font-family: 'Poppins', sans-serif;
        }

        .add-service-card {
          border: none;
          border-radius: 14px;
          box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
          background-color: #fff;
          transition: all 0.3s ease;
        }

        .add-service-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .add-service-header {
          background-color: #0F756D;
          color: #fff;
          text-align: center;
          font-weight: 600;
          font-size: 1.4rem;
          border-radius: 12px;
          padding: 12px;
          margin-bottom: 20px;
        }

        label {
          font-weight: 600;
          color: #0F756D;
          font-size: 0.95rem;
        }

        input, select {
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          font-size: 0.95rem;
          padding: 10px 12px;
          transition: all 0.3s ease;
        }

        input:focus, select:focus {
          border-color: #0F756D;
          box-shadow: 0 0 6px rgba(15, 117, 109, 0.4);
        }

        .btn-add-service {
          background-color: #0F756D;
          border: none;
          color: #fff;
          font-weight: 600;
          padding: 12px 35px;
          border-radius: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 10px rgba(15, 117, 109, 0.25);
          margin-bottom: 30px;
        }

        .btn-add-service:hover {
          background-color: #0d645e;
          transform: translateY(-2px);
        }

        .preview-img {
          width: 100px;
          height: 100px;
          border-radius: 10px;
          object-fit: cover;
          margin-top: 10px;
          border: 2px solid #0F756D;
        }

        @media (max-width: 768px) {
          .btn-add-service {
            width: 100%;
          }
        }
      `}</style>

      <div className="card add-service-card p-4">
        <div className="add-service-header">Add New Service</div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">

            {/* SERVICE NAME */}
            <div className="col-md-6">
              <label>Service Name</label>
              <input
                type="text"
                name="serviceName"
                value={formData.serviceName}
                onChange={handleChange}
                className={`form-control ${errors.serviceName ? "is-invalid" : ""}`}
                placeholder="Enter service name"
              />
              {errors.serviceName && (
                <div className="invalid-feedback">{errors.serviceName}</div>
              )}
            </div>

            {/* SERVICE TYPE */}
            <div className="col-md-6">
              <label>Service Type</label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className={`form-select ${errors.serviceType ? "is-invalid" : ""}`}
              >
                <option value="">Select Service Type</option>
                {serviceTypes.map((type, i) => (
                  <option key={i} value={type}>{type}</option>
                ))}
              </select>
              {errors.serviceType && (
                <div className="invalid-feedback">{errors.serviceType}</div>
              )}
            </div>

            {/* PRICE */}
            <div className="col-md-6">
              <label>Price (₹)</label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={`form-control ${errors.price ? "is-invalid" : ""}`}
                placeholder="Enter price"
              />
              {errors.price && <div className="invalid-feedback">{errors.price}</div>}
            </div>

            {/* DISCOUNT */}
            <div className="col-md-6">
              <label>Discount (%)</label>
              <input
                type="text"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
                className={`form-control ${errors.discount ? "is-invalid" : ""}`}
                placeholder="Enter discount"
              />
              {errors.discount && (
                <div className="invalid-feedback">{errors.discount}</div>
              )}
            </div>

            {/* SERVICE TIME */}
            <div className="col-md-6">
              <label>Service Time</label>
              <input
                type="text"
                name="serviceTime"
                value={formData.serviceTime}
                onChange={handleChange}
                className={`form-control ${errors.serviceTime ? "is-invalid" : ""}`}
                placeholder="e.g., 30 min, 1 hr"
              />
              {errors.serviceTime && (
                <div className="invalid-feedback">{errors.serviceTime}</div>
              )}
            </div>

            {/* LOCATION */}
            <div className="col-md-6">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`form-control ${errors.location ? "is-invalid" : ""}`}
                placeholder="Enter location"
              />
              {errors.location && (
                <div className="invalid-feedback">{errors.location}</div>
              )}
            </div>

            {/* OPENING TIME */}
            <div className="col-md-6">
              <label>Opening Time</label>
              <input
                type="time"
                name="openingTime"
                value={formData.openingTime}
                onChange={handleChange}
                className={`form-control ${errors.openingTime ? "is-invalid" : ""}`}
              />
              {errors.openingTime && (
                <div className="invalid-feedback">{errors.openingTime}</div>
              )}
            </div>

            {/* IMAGE UPLOAD */}
            <div className="col-md-6">
              <label>Upload Service Image</label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className={`form-control ${errors.image ? "is-invalid" : ""}`}
              />
              {errors.image && <div className="invalid-feedback">{errors.image}</div>}

              {preview && <img src={preview} className="preview-img" alt="Preview" />}
            </div>

            {/* SUBMIT BUTTON */}
            <div className="col-12 text-center mt-4">
              <button type="submit" className="btn btn-add-service">
                Add Service
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
