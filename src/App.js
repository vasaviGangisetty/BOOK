import React, { useState } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import Footer from './Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Services from './pages/Service';
import Sell from './pages/Sell';
import About from './pages/About';
import ExploreBooks from './pages/ExploreBooks';
import Message from './pages/Message';


function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/home';

  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('bookmeetUser');
    return stored ? { name: stored } : null;
  });

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const handleNavClick = () => setMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem('bookmeetUser');
    setUser(null);
  };

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <h1 className="logo">BookMeet</h1>

        <div className="login-button">
          {user ? (
            <>
              <span className="welcome-text">Welcome, {user.name}</span>
              <button onClick={handleLogout} className="btn-logout">Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn-login">Login</Link>
          )}
        </div>

        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <Link to="/home" onClick={handleNavClick}>Home</Link>
          <Link to="/sell" onClick={handleNavClick}>Sell</Link>
         
          <Link to="/services" onClick={handleNavClick}>Service</Link>
          <Link to="/about" onClick={handleNavClick}>About</Link>
       
  <Link to="/message" onClick={handleNavClick}>message</Link>

          

        </nav>
      </header>

      {/* ROUTES */}
      <main className={`main ${isHomePage ? 'home-bg' : ''}`}>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home user={user} />} />
          <Route path="/login" element={<Login onLogin={(name) => setUser({ name })} />} />
          <Route path="/register" element={<Register onLogin={(name) => setUser({ name })} />} />
          <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
       <Route path="/message" element={<Message />} />
<Route path="/explore" element={<ExploreBooks />} />

<Route path="/sell" element={<Sell />} /> </Routes>


      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default App;
