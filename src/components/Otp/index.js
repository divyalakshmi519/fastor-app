import React, { useState } from "react";
import "./index.css";

const Otp = ({ phone, onVerified }) => {
  const [otp, setOtp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp === "123456") {
      onVerified();
    } else {
      alert("Invalid OTP! Try 123456");
    }
  };

  return (
    <div className="otp-container">
      <div className="otp-card">
        <h2 className="otp-title">Verify OTP</h2>
        <p className="otp-subtitle">OTP sent to +91 {phone}</p>

        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="otp-input"
          />
          <button type="submit" className="otp-btn">
            Verify & Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default Otp;
