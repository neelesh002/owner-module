import React from "react";

export default function Subscription() {
  return (
    <>
      {/* 🔥 INTERNAL CSS (Responsive + clean + no external file) */}
      <style>{`
        .subscription-page {
          background: rgba(255,255,255,0.9);
          padding: 30px;
          border-radius: 18px;
          box-shadow: 0 6px 20px rgba(15,118,110,0.15);
          margin-top : 30px;
        }


        .subscription-title {
          font-size: 1.8rem;
          font-weight: 600;
          color: #0f766e;
          border-bottom: 3px solid #f59e0b;
          display: inline-block;
          margin-bottom: 20px;
          padding-bottom: 4px;
        }

        .plan-container {
          display: flex;
          gap: 20px;
        }

        .plan {
          padding: 20px;
          border: 1.5px solid #d1d5db;
          border-radius: 14px;
          width: 210px;
          background: rgba(255, 255, 255, 0.85);
          text-align: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          transition: 0.3s ease;
        }

        .plan:hover {
          background: #ecfeff;
          border-color: #0f766e;
          transform: scale(1.05);
        }

        .plan h4 {
          font-size: 1.2rem;
          color: #0f766e;
          margin-bottom: 10px;
        }

        .plan p {
          font-size: 1rem;
          margin-bottom: 15px;
          color: #333;
        }

        .btn-primary {
          background: #0f766e;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .btn-primary:hover {
          background: #115e59;
          transform: translateY(-2px);
        }

        .btn-outline {
          background: transparent;
          border: 2px solid #0f766e;
          color: #0f766e;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .btn-outline:hover {
          background: #0f766e;
          color: white;
        }

        /* 📱 Responsive Design */
        @media (max-width: 768px) {
          .plan-container {
            flex-wrap: wrap;
            justify-content: center;
          }
          .plan {
            width: 45%;
          }
        }

        @media (max-width: 480px) {
          .plan-container {
            flex-direction: column;
            align-items: center;
          }
          .plan {
            width: 100%;
            max-width: 300px;
          }
        }
      `}</style>

      <div className="subscription-page">
        <h2 className="subscription-title">Subscription</h2>

        <div className="plan-container">
          <div className="plan">
            <h4>Monthly</h4>
            <p>₹999 / month</p>
            <button className="btn-primary">Subscribe</button>
          </div>

          <div className="plan">
            <h4>Commission</h4>
            <p>2.5% / booking</p>
            <button className="btn-outline">Select</button>
          </div>
        </div>
      </div>
    </>
  );
}
