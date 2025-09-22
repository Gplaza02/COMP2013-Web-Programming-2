
import React from "react";

export default function Card(props) {
  console.log("Rendering Card:", props.name); 

  // Determine rating color
  const ratingColor = parseFloat(props.rating) > 4.0 ? "green" : "red";

  return (
    <div className="card">
      <img src={props.image} alt={props.name} className="card-image" />
      <h2>{props.name}</h2>
      <p>{props.country}</p>
      <p>{props.price}</p>
      <p style={{ color: ratingColor }}>
        Rating: {props.rating} ★
      </p>
      <button>Book Now</button>
    </div>
  );
}
