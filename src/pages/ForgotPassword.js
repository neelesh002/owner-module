import React, { useState } from "react";
import { Mail, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    // ✅ Simple validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setError("Please enter your email address.");
      return;
    } else if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    // ⏳ Simulate API request
    setTimeout(() => {
      setLoading(false);
      setMessage("A password reset link has been sent to your email.");
      setEmail("");
    }, 1500);
  };

  return (
    <div
      className="forgot-container"
      style={{
        backgroundImage: `url("/Images/A4.avif")`,
      }}
    >
      <div className="overlay"></div>

      <div className="forgot-box">
        <div className="icon">
          <Mail size={28} />
        </div>

        <h2>Forgot Password?</h2>
        <p>Enter your registered email address to receive a reset link.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
          
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="spin" size={18} />
            ) : (
              "Send Reset Link"
            )}
          </button>
        </form>

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}

        <button
          className="back-btn"
          onClick={() => navigate("/login")}
        >
          ← Back to Login
        </button>
      </div>
    </div>
  );
}
