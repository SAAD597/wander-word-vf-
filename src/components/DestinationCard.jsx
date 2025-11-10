"use client";

import { useState } from "react";
import "./DestinationCard.css";

export default function DestinationCard({ destination }) {
  const [isHovered, setIsHovered] = useState(false);

  const imageSrc = destination?.image
    ? `/destinations/${encodeURI(destination.image)}`
    : "/placeholder.svg";

  return (
    <div
      className={`destination-card ${isHovered ? "hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-image-wrapper">
        <img src={imageSrc} alt={destination.name} className="card-image" />
        <div className="card-overlay"></div>
        <div className="card-header">
          <span className="card-category">{destination.category}</span>
          <div className="card-rating">
            <span className="star">★</span>
            <span>{destination.rating}</span>
          </div>
        </div>
      </div>

      <div className="card-info">
        <h3 className="card-title">
          {destination.name}, {destination.location}
        </h3>
        <p className="card-description">{destination.description}</p>
      </div>
    </div>
  );
}
