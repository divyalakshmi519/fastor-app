import React, { useEffect, useState } from "react";
import "./index.css";
import fastorLogo from "../../assets/fastor-logo.png";

const mockRestaurants = [
  { id: 1, name: "Spice Garden", rating: 4.3, address: "MG Road, Bengaluru", imageURL: "https://placehold.co/400x300/orange/white?text=Spice+Garden" },
  { id: 2, name: "Ocean View", rating: 4.7, address: "Beach Road, Vizag", imageURL: "https://placehold.co/400x300/blue/white?text=Ocean+View" },
  { id: 3, name: "Green Leaf Café", rating: 4.2, address: "Park Street, Kolkata", imageURL: "https://placehold.co/400x300/green/white?text=Green+Leaf" },
  { id: 4, name: "Urban Tadka", rating: 4.5, address: "Powai, Mumbai", imageURL: "https://placehold.co/400x300/red/white?text=Urban+Tadka" },
  { id: 5, name: "BBQ Nation", rating: 4.6, address: "Banjara Hills, Hyderabad", imageURL: "https://placehold.co/400x300/brown/white?text=BBQ+Nation" },
  { id: 6, name: "Cafe Mocha", rating: 4.1, address: "Connaught Place, Delhi", imageURL: "https://placehold.co/400x300/gray/white?text=Cafe+Mocha" },
];

const RestaurantList = ({ onSelect, onLogout }) => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    setTimeout(() => setRestaurants(mockRestaurants), 300);
  }, []);

  return (
    <div className="list-container">
      <div className="list-header">
        <img src={fastorLogo} alt="Fastor Logo" className="fastor-logo" />
        <h2 className="list-title">Nearby Restaurants</h2>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>

      <div className="restaurant-grid">
        {restaurants.map((r) => (
          <div key={r.id} className="restaurant-card" onClick={() => onSelect(r)}>
            <img src={r.imageURL} alt={r.name} className="restaurant-img" />
            <h3>{r.name}</h3>
            <p>{r.address}</p>
            <span className="rating">⭐ {r.rating}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;
