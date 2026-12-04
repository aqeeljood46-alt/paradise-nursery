import React, { useState } from "react";
import AboutUs from "./AboutUs";
import "./App.css";

function App() {
  const [showStore, setShowStore] = useState(false);

  return (
    <div className="app-container">
      {!showStore ? (
        <div className="landing-page">
          <div className="landing-overlay">
            <h1>Paradise Nursery</h1>
            <p>Where Nature Meets Serenity</p>
            <button
              className="get-started-btn"
              onClick={() => setShowStore(true)}
            >
              Get Started
            </button>
            <AboutUs />
          </div>
        </div>
      ) : (
        <div className="store-section">
          <h2>Paradise Nursery - Plant Collection</h2>
          <button onClick={() => setShowStore(false)}>Back to Home</button>
        </div>
      )}
    </div>
  );
}

export default App;
