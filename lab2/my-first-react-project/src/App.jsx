import React from "react";
import "./App.css";
import Card from "./components/Card.jsx";


// Import images
import resort1 from "./assets/images/1.jpg";
import resort2 from "./assets/images/2.jpg";
import resort3 from "./assets/images/3.jpg";
import resort4 from "./assets/images/4.jpg";
import resort5 from "./assets/images/5.jpg";
import resort6 from "./assets/images/6.jpg";


export default function App() {
  return (
    <>
      <h1>Resort Lite</h1>
      <div className="cards-container">
        <Card name="Gili Air Hotel" country="Indonesia" price="$589/night" rating="4.8" image={resort1} />
        <Card name="Hilton Resort" country="Seychelles" price="$629/night" rating="4.2" image={resort2} />
        <Card name="Goa Resort" country="US Virgin Island" price="$485/night" rating="3.5" image={resort3} />
        <Card name="Kuredu Resort" country="Bahamas" price="$729/night" rating="4.9" image={resort4} />
        <Card name="Trou D'eau Douce" country="Mauritius" price="$877/night" rating="4.9" image={resort5} />
        <Card name="Staniel Cay Hotel" country="Bermuda" price="$365/night" rating="3.2" image={resort6} />
      </div>
    </>
  );
}
