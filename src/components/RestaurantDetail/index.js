import React, { useEffect, useRef, useState } from "react";
import "./index.css";
import { fetchRestaurantById } from "../../api/apiService";
import { useParams, useNavigate } from "react-router-dom";

import logoImage from "../../assets/fastor-logo.png";

export default function RestaurantDetail({ onLogout }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const canvasRef = useRef(null);
  const [logoPos, setLogoPos] = useState(null);
  const [dragging, setDragging] = useState(false);
  const logoSize = 100;

  useEffect(() => {
    fetchRestaurantById(id)
      .then((r) => setRestaurant(r))
      .catch(() => alert("Restaurant not found"));
  }, [id]);

  useEffect(() => {
    if (!restaurant) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const base = new Image();
    const logo = new Image();

    base.crossOrigin = "anonymous";
    base.src = restaurant.imageURL;
    logo.src = logoImage; 

    base.onload = () => {
      const maxW = 900;
      const scale = Math.min(1, maxW / base.width);
      canvas.width = base.width * scale;
      canvas.height = base.height * scale;
      ctx.drawImage(base, 0, 0, canvas.width, canvas.height);

      const defaultPos = {
        x: (canvas.width - logoSize) / 2,
        y: (canvas.height - logoSize) / 2,
      };
      if (!logoPos) setLogoPos(defaultPos);

      logo.onload = () => {
        const pos = logoPos || defaultPos;
        ctx.drawImage(logo, pos.x, pos.y, logoSize, logoSize);
      };
    };
  }, [restaurant, logoPos]);

  const startDrag = (e) => {
    setDragging(true);
    e.preventDefault();
  };

  const endDrag = () => setDragging(false);

  const move = (e) => {
    if (!dragging) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = Math.max(0, Math.min(clientX - rect.left - logoSize / 2, canvas.width - logoSize));
    const y = Math.max(0, Math.min(clientY - rect.top - logoSize / 2, canvas.height - logoSize));
    setLogoPos({ x, y });
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    canvas.toBlob(async (blob) => {
      if (!blob) return alert("Unable to create image");
      const file = new File([blob], "fastor.png", { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: restaurant.name });
        } catch {
          alert("Share canceled or failed");
        }
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "fastor.png";
        a.click();
        URL.revokeObjectURL(url);
        alert("Image downloaded (sharing not supported)");
      }
    }, "image/png");
  };

  if (!restaurant)
    return (
      <div className="container">
        <p className="loading-text">Loading restaurant details...</p>
      </div>
    );

  return (
    <div className="container">
      <header className="detail-header">
        <button className="back" onClick={() => navigate("/list")}>
          ← Back
        </button>
        <h2>{restaurant.name}</h2>
        <div className="header-actions">
          <button className="btn secondary" onClick={onLogout}>
            Logout
          </button>
          <button className="btn" onClick={handleShare}>
            Share
          </button>
        </div>
      </header>

      <div
        className="canvas-wrap"
        onMouseMove={move}
        onMouseUp={endDrag}
        onTouchMove={move}
        onTouchEnd={endDrag}
      >
        <canvas
          ref={canvasRef}
          onMouseDown={startDrag}
          onTouchStart={startDrag}
          className="restaurant-canvas"
        />
      </div>

      <p className="address">
        {restaurant.address} ⭐ {restaurant.rating}
      </p>
      <p className="tip">
        Tip: Drag or touch the image to reposition the Fastor logo, then tap Share
      </p>
    </div>
  );
}
