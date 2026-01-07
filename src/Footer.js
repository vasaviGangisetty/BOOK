import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-section company">
        <h3>COMPANY</h3>
        <ul>
          <li><a href="/Carrers">Careers</a></li>
          <li><a href="/Privacy">Privacy</a></li>
          <li><a href="/Ad prefarances">Ad Preferences</a></li>
        </ul>
      </div>

      <div className="footer-section work-with-us">
        <h3>WORK WITH US</h3>
        <ul>
          <li><a href="/authors">Authors</a></li>
<li><a href="/authors-blog">Authors & ads blog</a></li>

        </ul>
      </div>

      <div className="footer-section app-links">
        <h3>GET THE APP</h3>
        <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Get it on Google Play"
          />
        </a>
      </div>

      <div className="footer-section connect">
        <h3>CONNECT</h3>
        <div className="social-icons">
  
<a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/4/4f/Twitter-logo.svg"
    alt="Twitter"
    style={{ width: '30px', marginRight: '10px' }}
    onError={(e) => {
      e.target.onerror = null;
      e.target.src = 'https://abs.twimg.com/icons/apple-touch-icon-192x192.png';
    }}
  />
</a>
<a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
    alt="Instagram"
    style={{ width: '30px', marginRight: '10px' }}
    onError={(e) => {
      e.target.onerror = null;
      e.target.src = 'https://instagram-brand.com/wp-content/uploads/2016/11/app-icon2.png';
    }}
  />
</a>


          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg"
              alt="LinkedIn"
            />
          </a>
        </div>
      </div>
      


      <div className="footer-section copyright">
        <p>&copy; 2025 BookMeet, Inc.</p>
        <p>Desktop version</p>
      </div>
    </footer>
  );
};

export default Footer;
