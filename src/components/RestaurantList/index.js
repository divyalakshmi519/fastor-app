import React, { useEffect, useState } from "react";
import "./index.css";
import { fetchRestaurants } from "../../api/apiService";
import { useNavigate } from "react-router-dom";
import logoImage from "../../assets/fastor-logo.png";

export default function RestaurantList({ onLogout }) {
  const [list, setList] = useState([]);    
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetchRestaurants()
      .then((data) => {
        if (isMounted) {
          setList(Array.isArray(data) ? data : []);  
        }
      })
      .catch(() => alert("Failed to load restaurants"))
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; }; 
  }, []);

  const handleCard = (id) => {
    navigate(`/detail/${id}`);
  };

  if (loading) {
    return <p className="loading-text">Loading...</p>;
  }

  if (!list.length) {
    return <p className="no-data">No restaurants found.</p>;
  }

  return (
    <div className="list-root container">
      <header className="header">
        <div className="logo-title">
          <img src={logoImage} alt="logo" className="logo" />
          <h2>Nearby Restaurants</h2>
        </div>
        <button
          className="btn secondary"
          onClick={() => {
            localStorage.removeItem("isAuthenticated");
            navigate("/login");
          }}
        >
          Logout
        </button>
      </header>

      <div className="grid">
        {list.map((r) => (
          <div
            key={r.id}
            className="card"
            onClick={() => handleCard(r.id)}
          >
            <img src={r.imageURL} alt={r.name} className="card-img" />
            <div className="card-body">
              <h3>{r.name}</h3>
              <p className="muted">{r.address}</p>
              <div className="rating">⭐ {r.rating}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
