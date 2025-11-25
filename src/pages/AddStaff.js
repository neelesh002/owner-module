import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import './AddStaff.css'

export default function AddStaff() {
  const [formData, setFormData] = useState({
    staffName: "",
    email: "",
    phone: "",
    role: "",
    branch: "",
    workingHours: "",
    shiftStart: "",
    shiftEnd: "",
    leaves: "",
    joiningDate: "",
    image: null,
  });

  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);

  // VALIDATION PATTERNS
  const onlyLetters = /^[A-Za-z\s]+$/;
  const onlyNumbers = /^[0-9]+$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const branchPattern = /^[A-Za-z0-9\s,.-]+$/;

  const validateField = (name, value) => {
    let errorMsg = "";

    switch (name) {
      case "staffName":
        if (!value.trim()) errorMsg = "Staff name is required.";
        else if (!onlyLetters.test(value))
          errorMsg = "Only letters allowed.";
        break;

      case "email":
        if (!value.trim()) errorMsg = "Email is required.";
        else if (!emailPattern.test(value))
          errorMsg = "Enter a valid email.";
        break;

      case "phone":
        if (!value.trim()) errorMsg = "Phone number is required.";
        else if (!onlyNumbers.test(value))
          errorMsg = "Only digits allowed.";
        else if (value.length !== 10)
          errorMsg = "Phone must be 10 digits.";
        break;

      case "branch":
        if (!value.trim()) errorMsg = "Branch name is required.";
        else if (!branchPattern.test(value))
          errorMsg = "Invalid branch name.";
        break;

      case "workingHours":
        if (!value.trim()) errorMsg = "Working hours required.";
        else if (!onlyNumbers.test(value))
          errorMsg = "Must contain only digits.";
        break;

      case "leaves":
        if (value && !onlyNumbers.test(value))
          errorMsg = "Only digits allowed.";
        break;

      case "role":
        if (!value.trim()) errorMsg = "Select a role.";
        break;

      case "shiftStart":
        if (!value.trim()) errorMsg = "Shift start time required.";
        break;

      case "shiftEnd":
        if (!value.trim()) errorMsg = "Shift end time required.";
        break;

      case "joiningDate":
        if (!value.trim()) errorMsg = "Joining date required.";
        break;

      case "image":
        if (!value) errorMsg = "Please upload an image.";
        break;

      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    // Image upload
    if (name === "image" && files.length > 0) {
      setFormData({ ...formData, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
      validateField(name, files[0]);
      return;
    }

    // Prevent typing letters in numeric fields
    if (name === "phone" || name === "workingHours" || name === "leaves") {
      if (!/^[0-9]*$/.test(value)) return;
    }

    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const validateForm = () => {
    let valid = true;
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      const value = formData[key];

      validateField(key, value);

      if (!value && key !== "leaves") {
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const owner = JSON.parse(localStorage.getItem("owner"));
    const ownerId = owner?.ownerId || owner?.id;

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    data.append("ownerId", ownerId);

    try {
      const res = await fetch("http://localhost:7071/api/staff/add", {
        method: "POST",
        body: data,
      });

      if (res.ok) {
        alert("✅ Staff added successfully!");
        setFormData({
          staffName: "",
          email: "",
          phone: "",
          role: "",
          branch: "",
          workingHours: "",
          shiftStart: "",
          shiftEnd: "",
          leaves: "",
          joiningDate: "",
          image: null,
        });
        setPreview(null);
        setErrors({});
      } else {
        alert("❌ Failed to add staff");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Network error");
    }
  };

  return (
    <div className="container mt-2">
      <div
        className="card shadow p-4"
        style={{
          borderRadius: "15px",
          paddingBottom: "110px", 
        }}
      >
        <h4
          className="text-center mb-4 fw-bold"
          style={{
            backgroundColor: "#0F736B",
            color: "#fff",
            padding: "12px 0",
            borderRadius: "10px 10px 0 0",
          }}
        >
          Add New Staff
        </h4>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">

            {/* STAFF NAME */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Staff Name</label>
              <input
                type="text"
                name="staffName"
                value={formData.staffName}
                onChange={handleChange}
                className={`form-control ${errors.staffName ? "is-invalid" : ""}`}
                placeholder="Enter staff name"
              />
              {errors.staffName && (
                <div className="invalid-feedback">{errors.staffName}</div>
              )}
            </div>

            {/* EMAIL */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                placeholder="Enter email"
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>

            {/* PHONE */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                placeholder="Enter 10-digit phone"
              />
              {errors.phone && (
                <div className="invalid-feedback">{errors.phone}</div>
              )}
            </div>

            {/* ROLE */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`form-select ${errors.role ? "is-invalid" : ""}`}
              >
                <option value="">Select Role</option>
                <option>Hair Stylist</option>
                <option>Beautician</option>
                <option>Cleaner</option>
                <option>Receptionist</option>
                <option>Manager</option>
                <option>Makeup Artist</option>
                <option>Nail Artist</option>
              </select>
              {errors.role && (
                <div className="invalid-feedback">{errors.role}</div>
              )}
            </div>

            {/* BRANCH */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Branch</label>
              <input
                type="text"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className={`form-control ${errors.branch ? "is-invalid" : ""}`}
                placeholder="Enter branch"
              />
              {errors.branch && (
                <div className="invalid-feedback">{errors.branch}</div>
              )}
            </div>

            {/* WORKING HOURS */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Working Hours</label>
              <input
                type="text"
                name="workingHours"
                value={formData.workingHours}
                onChange={handleChange}
                className={`form-control ${errors.workingHours ? "is-invalid" : ""}`}
                placeholder="e.g., 8"
              />
              {errors.workingHours && (
                <div className="invalid-feedback">{errors.workingHours}</div>
              )}
            </div>

            {/* SHIFT START */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Shift Start</label>
              <input
                type="time"
                name="shiftStart"
                value={formData.shiftStart}
                onChange={handleChange}
                className={`form-control ${errors.shiftStart ? "is-invalid" : ""}`}
              />
              {errors.shiftStart && (
                <div className="invalid-feedback">{errors.shiftStart}</div>
              )}
            </div>

            {/* SHIFT END */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Shift End</label>
              <input
                type="time"
                name="shiftEnd"
                value={formData.shiftEnd}
                onChange={handleChange}
                className={`form-control ${errors.shiftEnd ? "is-invalid" : ""}`}
              />
              {errors.shiftEnd && (
                <div className="invalid-feedback">{errors.shiftEnd}</div>
              )}
            </div>

            {/* LEAVES */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Leaves</label>
              <input
                type="text"
                name="leaves"
                value={formData.leaves}
                onChange={handleChange}
                className={`form-control ${errors.leaves ? "is-invalid" : ""}`}
                placeholder="e.g., 4"
              />
              {errors.leaves && (
                <div className="invalid-feedback">{errors.leaves}</div>
              )}
            </div>

            {/* JOINING DATE */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Joining Date</label>
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                className={`form-control ${errors.joiningDate ? "is-invalid" : ""}`}
              />
              {errors.joiningDate && (
                <div className="invalid-feedback">{errors.joiningDate}</div>
              )}
            </div>

            {/* IMAGE */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Upload Image</label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className={`form-control ${errors.image ? "is-invalid" : ""}`}
              />
              {errors.image && (
                <div className="invalid-feedback">{errors.image}</div>
              )}

              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-2 rounded"
                  style={{ width: "100px", height: "100px", objectFit: "cover" }}
                />
              )}
            </div>

            {/* SUBMIT BUTTON */}
            <div className="col-12 d-flex justify-content-center mt-4">
  <button
    type="submit"
    className="btn add-staff-btn fw-bold"
  >
    Add Staff
  </button>
</div>

          </div>
        </form>
      </div>
    </div>
  );
}
