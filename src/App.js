import React, { useEffect, useState } from "react";
import {Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import Otp from "./components/Otp";
import RestaurantList from "./components/RestaurantList";
import RestaurantDetail from "./components/RestaurantDetail";

function AppRoutes() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated") === "true";
    setIsAuthenticated(auth);
  }, []);

  const handleLogin = (phone) => {
    localStorage.setItem("phone", phone);
    navigate("/otp");
  };

  const handleOtpVerified = () => {
    localStorage.setItem("isAuthenticated", "true");
    setIsAuthenticated(true);
    navigate("/list");
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("phone");
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login onNext={handleLogin} />} />
      <Route path="/otp" element={<Otp onVerified={handleOtpVerified} />} />
      <Route
        path="/list"
        element={
          isAuthenticated ? (
            <RestaurantList onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/detail/:id"
        element={
          isAuthenticated ? (
            <RestaurantDetail onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;

