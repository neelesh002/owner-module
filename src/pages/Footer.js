// src/components/Footer.js
import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        © {new Date().getFullYear()}{" "}
        <span>Kavya Infoweb</span> — All Rights Reserved
      </div>

      <div className="footer-right">
        <a
          href="https://kavyainfoweb.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Design & Developed by Kavya Infoweb Pvt. Ltd
        </a>
      </div>
    </footer>
  );
}
