import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="overlay">
          <h1>About BookMeet</h1>
          <p>
            Connecting book lovers worldwide through a revolutionary platform that makes reading accessible, affordable, and sustainable.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="story-section">
        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            NearBook is a revolutionary used books platform that connects book lovers across the world. We make reading accessible and sustainable by enabling users to buy, sell, or discover books in various genres and languages. More than a marketplace, NearBook is a community where readers share reviews and recommendations.
          </p>
        </div>
        <div className="story-image"></div>
      </section>

      {/* Our Features */}
      <section className="features-section">
        <h2>Our Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="icon swap-icon"></div>
            <h3>BookSwap</h3>
            <p>Exchange books with others for free and refresh your collection.</p>
          </div>
          <div className="feature-card">
            <div className="icon donate-icon"></div>
            <h3>BookDonate</h3>
            <p>Donate books to verified charities and track your impact.</p>
          </div>
          <div className="feature-card">
            <div className="icon library-icon"></div>
            <h3>Library Partnership</h3>
            <p>Borrow books from libraries and enjoy exclusive discounts.</p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="values-section">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="icon heart-icon"></div>
            <h3>Accessibility</h3>
            <p>Making reading affordable and accessible to everyone, everywhere.</p>
          </div>
          <div className="value-card">
            <div className="icon leaf-icon"></div>
            <h3>Sustainability</h3>
            <p>Promoting eco-friendly reading by giving books a second life.</p>
          </div>
          <div className="value-card">
            <div className="icon community-icon"></div>
            <h3>Community</h3>
            <p>Building a vibrant community of passionate readers and learners.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
