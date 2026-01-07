import React from 'react';
import { Link } from 'react-router-dom';

function Home({ user }) {
  return (
    <div className="home-page">
      <div className="hero-overlay">
        <h1>Your Next Book is Just a Tap Away</h1>
        <p>Buy, sell, borrow, and exchange books easily with BookMeet – connecting book lovers worldwide.</p>
        <Link to="/explore" className="explore-btn">Explore Now</Link>
      </div>

      {user ? (
        <h2 className="greeting">Hello, {user.name}</h2>
      ) : (
        <p className="login-prompt">Please login or register to continue.</p>
      )}
    </div>
    
  );
}

export default Home;
