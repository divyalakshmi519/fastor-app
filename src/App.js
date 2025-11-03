import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Otp from "./components/Otp";
import RestaurantList from "./components/RestaurantList";
import RestaurantDetail from "./components/RestaurantDetail";
import "./App.css";

function App() {
  const [step, setStep] = useState("login");
  const [phone, setPhone] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [popup, setPopup] = useState("");

  useEffect(() => {
    const savedStep = localStorage.getItem("step");
    const savedPhone = localStorage.getItem("phone");
    if (savedStep && savedPhone) {
      setStep(savedStep);
      setPhone(savedPhone);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("step", step);
    localStorage.setItem("phone", phone);
  }, [step, phone]);

  const handleLoginNext = (phoneNumber) => {
    setPhone(phoneNumber);
    setStep("otp");
  };

  const handleOtpVerified = () => {
    setPopup("OTP Verified Successfully!");
    setTimeout(() => {
      setPopup("");
      setStep("list");
    }, 1200);
  };

  const handleSelectRestaurant = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setStep("detail");
  };

  const handleBack = () => {
    setStep("list");
    setSelectedRestaurant(null);
  };

  const handleLogout = () => {
    setPopup("Logged out successfully!");
    setTimeout(() => {
      localStorage.clear(); 
      setPopup("");
      setStep("login");
      setPhone("");
      setSelectedRestaurant(null);
    }, 1200);
  };

  return (
    <div className="app-container">
      {popup && <div className="popup">{popup}</div>}

      {step === "login" && <Login onNext={handleLoginNext} />}
      {step === "otp" && <Otp phone={phone} onVerified={handleOtpVerified} />}
      {step === "list" && (
        <RestaurantList onSelect={handleSelectRestaurant} onLogout={handleLogout} />
      )}
      {step === "detail" && (
        <RestaurantDetail
          restaurant={selectedRestaurant}
          onBack={handleBack}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;
