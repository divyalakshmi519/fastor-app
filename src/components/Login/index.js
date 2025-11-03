import React, { useState } from "react";
import "./index.css";

const Login = ({ onNext }) => {
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit number");
      return;
    }
    onNext(phone);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome to Fastor</h2>
        <p className="login-subtitle">Enter your mobile number to continue</p>

        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Enter mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="login-input"
          />
          <button type="submit" className="login-btn">
            Get OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
