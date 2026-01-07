import React from "react";
import "./Service.css";

const Service = () => {
  return (
    <div className="service-container">
     
      {/* Cards */}
      <div className="service-card top-card">
        <span className="icon">🛒</span>
        <h3>Buy Books</h3>
        <p>Find pre-loved books at great prices from sellers worldwide.</p>
      </div>

      <div className="service-card bottom-card">
        <span className="icon">🏷️</span>
        <h3>Sell Books</h3>
        <p>List your books for sale and connect with buyers instantly.</p>
      </div>

      <div className="service-card left-card">
        <span className="icon">🎁</span>
        <h3>Donate Books</h3>
        <p>Donate your books to schools, libraries, and community centers.</p>
      </div>

      <div className="service-card right-card">
        <span className="icon">👥</span>
        <h3>Community</h3>
        <p>Connect with book lovers, share reviews and recommendations.</p>
      </div>
    </div>
  );
};

export default Service;
