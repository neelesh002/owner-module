import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));

    if (errors[name]) {
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors };
        delete newErrors[name];
        return newErrors;
      });
    }

    setBackendError(""); // clear backend errors when typing
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setBackendError("");

    try {
      const res = await fetch("http://localhost:7071/api/owner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        setBackendError(text || "Invalid email or password");
        setLoading(false);
        return;
      }

      const ownerData = await res.json();

      // ✅ store user in localStorage
      localStorage.setItem("owner", JSON.stringify(ownerData));

      alert("✅ Login Successful!");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setBackendError("Network error. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      {/* Left Side */}
      <div className="login-image">
        <img src="/Images/A3.avif" alt="Login waiting area" />
      </div>

      {/* Right Side */}
      <div className="login-form">
        <h1 className="title">Welcome Back!</h1>
        <p className="subtitle">
          Log in to continue managing your bookings and business profile.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={errors.password ? "input-error" : ""}
            />
            {errors.password && <p className="error-message">{errors.password}</p>}

            <div className="forgot-password">
              <Link to="/forgot-password" className="forgot-link">
                Forgot Password?
              </Link>
            </div>
          </div>

          {/* Backend Error */}
          {backendError && <p className="error-message">{backendError}</p>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Please wait..." : "Login"}
          </button>

          <div className="register-prompt">
            Don’t have an account?
            <Link to="/register" className="register-link">
              Register Now
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
