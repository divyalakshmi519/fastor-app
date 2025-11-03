import React, { useEffect, useRef } from "react";
import "./index.css";
import fastorLogo from "../../assets/fastor-logo.png";

const RestaurantDetail = ({ restaurant, onBack, onLogout }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (restaurant && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const restImg = new Image();
      const logo = new Image();

      restImg.crossOrigin = "anonymous";
      restImg.src = restaurant.imageURL;
      logo.src = fastorLogo;

      restImg.onload = () => {
        canvas.width = restImg.width;
        canvas.height = restImg.height;
        ctx.drawImage(restImg, 0, 0);
        const x = (canvas.width - 100) / 2;
        const y = (canvas.height - 100) / 2;
        logo.onload = () => ctx.drawImage(logo, x, y, 100, 100);
      };
    }
  }, [restaurant]);

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!navigator.canShare) {
      alert("Share not supported on this browser.");
      return;
    }
    canvas.toBlob(async (blob) => {
      const file = new File([blob], "fastor.png", { type: "image/png" });
      try {
        await navigator.share({
          files: [file],
          title: "Fastor Restaurant Image",
        });
      } catch {
        alert("Share failed. Try again on mobile.");
      }
    });
  };

  return (
    <div className="detail-container">
      <div className="detail-header">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <img src={fastorLogo} alt="Fastor Logo" className="fastor-logo" />
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="detail-body">
        <h2 className="rest-name">{restaurant.name}</h2>
        <canvas ref={canvasRef} className="restaurant-canvas"></canvas>
        <button className="share-btn" onClick={handleShare}>
          Share Image
        </button>
      </div>
    </div>
  );
};

export default RestaurantDetail;
