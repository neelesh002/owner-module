import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    ownerName: "",
    salonName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    location: "",
    businessId: "",
    businessLicense: null,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: files ? files[0] : value,
    }));

    setErrors((prev) => {
      const newErr = { ...prev };
      delete newErr[name];
      return newErr;
    });
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;
    const noNumberRegex = /\d/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!formData.ownerName.trim()) {
      newErrors.ownerName = "Owner Name is required.";
    } else if (noNumberRegex.test(formData.ownerName)) {
      newErrors.ownerName = "Owner Name cannot contain numbers.";
    }

    if (!formData.salonName.trim()) {
      newErrors.salonName = "Salon Name is required.";
    } else if (noNumberRegex.test(formData.salonName)) {
      newErrors.salonName = "Salon Name cannot contain numbers.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required.";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must be at least 8 characters with uppercase, lowercase, number and special character.";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone Number is required.";
    } else if (!phoneRegex.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone Number must be 10 digits.";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required.";
    }

    if (!formData.businessId.trim()) {
      newErrors.businessId = "Business ID is required.";
    } else if (formData.businessId.length < 3) {
      newErrors.businessId = "Business ID must be at least 3 characters.";
    }

    if (!formData.businessLicense) {
      newErrors.businessLicense = "Business License is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const uploadData = new FormData();
      uploadData.append("ownerName", formData.ownerName);
      uploadData.append("salonName", formData.salonName);
      uploadData.append("email", formData.email);
      uploadData.append("password", formData.password);
      uploadData.append("phoneNumber", formData.phoneNumber);
      uploadData.append("location", formData.location);
      uploadData.append("businessId", formData.businessId);
      uploadData.append("license", formData.businessLicense);

      const res = await fetch("http://localhost:7071/api/owner/register", {
        method: "POST",
        body: uploadData,
      });

      if (!res.ok) {
        const text = await res.text();
        alert("❌ Registration failed: " + text);
      } else {
        alert("✅ Registration successful! Admin will verify your account.");
        navigate("/login");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Something went wrong. Check console.");
    }

    setLoading(false);
  };

  return (
    <div className="register-container">
      <div className="register-form">
        <h1 className="title">Register Your Salon</h1>
        <p className="subtitle">
          Create and verify your salon business profile in minutes to start
          managing bookings and customers.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Owner Name</label>
            <input
              type="text"
              name="ownerName"
              value={formData.ownerName}
              onChange={handleChange}
              className={errors.ownerName ? "input-error" : ""}
              placeholder="Enter owner's full name"
            />
            {errors.ownerName && (
              <p className="error-message">{errors.ownerName}</p>
            )}
          </div>

          <div className="form-group">
            <label>Salon Name</label>
            <input
              type="text"
              name="salonName"
              value={formData.salonName}
              onChange={handleChange}
              className={errors.salonName ? "input-error" : ""}
              placeholder="Enter salon name"
            />
            {errors.salonName && (
              <p className="error-message">{errors.salonName}</p>
            )}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "input-error" : ""}
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="error-message">{errors.email}</p>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "input-error" : ""}
              placeholder="Enter password"
            />
            {errors.password && (
              <p className="error-message">{errors.password}</p>
            )}
            <small className="password-hint">
              Must contain 8+ characters with uppercase, lowercase, number and
              special character
            </small>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={errors.confirmPassword ? "input-error" : ""}
              placeholder="Confirm your password"
            />
            {errors.confirmPassword && (
              <p className="error-message">{errors.confirmPassword}</p>
            )}
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className={errors.phoneNumber ? "input-error" : ""}
              placeholder="10 digit mobile number"
            />
            {errors.phoneNumber && (
              <p className="error-message">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={errors.location ? "input-error" : ""}
              placeholder="Salon location"
            />
            {errors.location && (
              <p className="error-message">{errors.location}</p>
            )}
          </div>

          <div className="form-group">
            <label>Business ID</label>
            <input
              type="text"
              name="businessId"
              value={formData.businessId}
              onChange={handleChange}
              className={errors.businessId ? "input-error" : ""}
              placeholder="Enter business registration ID"
            />
            {errors.businessId && (
              <p className="error-message">{errors.businessId}</p>
            )}
          </div>

          <div className="form-group">
            <label>Upload Business License</label>
            <input
              type="file"
              name="businessLicense"
              onChange={handleChange}
              accept=".jpg,.jpeg,.png,.pdf"
            />
            {errors.businessLicense && (
              <p className="error-message">{errors.businessLicense}</p>
            )}
            <small className="file-hint">
              Accepted formats: JPG, PNG, PDF
            </small>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Please wait..." : "Register Now"}
          </button>

          <div className="login-prompt">
            Already have an account?{" "}
            <Link to="/login" className="login-link">
              Login
            </Link>
          </div>
        </form>

        <div className="verify-section">
          <img src="/Images/A3.png" alt="verify" />
          <p>Your business will be verified within 48 hours</p>
        </div>
      </div>
    </div>
  );
};

export default Register;
