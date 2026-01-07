import React, { useState } from 'react';
import './auth.css';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem("bookmeetUser", data.user.username);
        if (typeof onLogin === "function") onLogin(data.user.username);
        navigate("/home");
      } else {
        alert(data.message || "Invalid username or password");
      }
    } catch (error) {
      console.error("Error logging in:", error);
      alert("Error connecting to server. Make sure backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-fullscreen">
      <img
        src="https://cdn.pixabay.com/photo/2018/01/17/18/43/book-3088775_1280.jpg"
        alt="Book Background"
        className="auth-background"
      />

      <h1 className="auth-title">Login For BookMeet</h1>

      <div className="auth-overlay">
        <form className="auth-form-box" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {!loading ? (
            <button type="submit">Login</button>
          ) : (
            <button disabled>Logging in...</button>
          )}

          <p className="auth-switch">
            New user?{" "}
            <span onClick={() => navigate("/register")}>Register</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
