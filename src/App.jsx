import React, { useState, useEffect } from 'react';
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP, FaEnvelope, FaCrown, FaLeaf, FaCheckCircle } from 'react-icons/fa';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [days, setDays] = useState(45);
  const [hours, setHours] = useState(12);
  const [minutes, setMinutes] = useState(30);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else {
        if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          if (hours > 0) {
            setHours(hours - 1);
            setMinutes(59);
            setSeconds(59);
          } else {
            if (days > 0) {
              setDays(days - 1);
              setHours(23);
              setMinutes(59);
              setSeconds(59);
            }
          }
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [days, hours, minutes, seconds]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
      // In a real app, you would send this to your backend
      console.log('Email submitted:', email);
      setEmail('');
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <div className="logo-container">
          <FaCrown className="crown-icon" />
          <h1 className="logo">Royal Chai</h1>
        </div>
        <nav className="nav">
          <a href="#about" className="nav-link">About</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#notify" className="nav-link">Notify Me</a>
        </nav>
      </header>

      <main className="main-content">
        <section className="hero-section">
          <div className="hero-content">
            <div className="tagline-container">
              <h2 className="tagline">Brew the Royal Tradition</h2>
              <div className="divider"></div>
              <p className="brand-description">
                Experience the regal taste of authentic Indian chai with our premium instant tea premix. 
                Inspired by centuries-old recipes from royal households, each cup brings you the perfect 
                blend of aromatic spices, rich tea leaves, and tradition.
              </p>
            </div>

            <div className="product-showcase">
              <div className="chai-cup">
                <div className="cup-top">
                  <div className="steam">
                    <div className="steam-1"></div>
                    <div className="steam-2"></div>
                    <div className="steam-3"></div>
                  </div>
                  <div className="tea"></div>
                  <div className="spice-1"></div>
                  <div className="spice-2"></div>
                  <div className="spice-3"></div>
                </div>
                <div className="cup-handle"></div>
                <div className="cup-base"></div>
              </div>
              <div className="spice-icons">
                <FaLeaf className="spice-icon" />
                <div className="spice-dot"></div>
                <div className="spice-dot"></div>
                <div className="spice-dot"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="countdown-section">
          <div className="launch-badge">
            <span className="launch-text">Launching Soon</span>
            <div className="badge-decoration"></div>
          </div>
          
          <h3 className="countdown-title">Our Royal Unveiling In</h3>
          
          <div className="countdown-container">
            <div className="countdown-item">
              <span className="countdown-value">{days.toString().padStart(2, '0')}</span>
              <span className="countdown-label">Days</span>
            </div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item">
              <span className="countdown-value">{hours.toString().padStart(2, '0')}</span>
              <span className="countdown-label">Hours</span>
            </div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item">
              <span className="countdown-value">{minutes.toString().padStart(2, '0')}</span>
              <span className="countdown-label">Minutes</span>
            </div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item">
              <span className="countdown-value">{seconds.toString().padStart(2, '0')}</span>
              <span className="countdown-label">Seconds</span>
            </div>
          </div>
        </section>

        <section className="features-section">
          <h3 className="section-title">The Royal Experience</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-container">
                <FaCrown className="feature-icon" />
              </div>
              <h4 className="feature-title">Royal Recipe</h4>
              <p className="feature-description">
                Authentic blend inspired by recipes passed down through generations of Indian royalty.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-container">
                <FaLeaf className="feature-icon" />
              </div>
              <h4 className="feature-title">Premium Ingredients</h4>
              <p className="feature-description">
                Finest Assam tea leaves blended with handpicked spices for a rich, aromatic experience.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-container">
                <FaCheckCircle className="feature-icon" />
              </div>
              <h4 className="feature-title">Instant Preparation</h4>
              <p className="feature-description">
                Just add hot water or milk for a perfect cup of chai in seconds, without compromising on flavor.
              </p>
            </div>
          </div>
        </section>

        <section className="signup-section" id="notify">
          <div className="signup-container">
            <h3 className="signup-title">Join the Royal Tea Circle</h3>
            <p className="signup-description">
              Be the first to experience Royal Chai. Sign up for exclusive launch updates and special offers.
            </p>
            
            {submitted ? (
              <div className="success-message">
                <FaCheckCircle className="success-icon" />
                <p>Thank you! You'll be among the first to experience Royal Chai.</p>
              </div>
            ) : (
              <form className="signup-form" onSubmit={handleSubmit}>
                <div className="input-group">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    className="email-input"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="submit-btn">
                    Notify Me
                  </button>
                </div>
                <p className="form-note">
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </section>

        <section className="social-section">
          <h3 className="social-title">Follow Our Journey</h3>
          <div className="social-icons">
            <a href="#" className="social-link" aria-label="Instagram">
              <FaInstagram className="social-icon" />
            </a>
            <a href="#" className="social-link" aria-label="Facebook">
              <FaFacebookF className="social-icon" />
            </a>
            <a href="#" className="social-link" aria-label="Twitter">
              <FaTwitter className="social-icon" />
            </a>
            <a href="#" className="social-link" aria-label="Pinterest">
              <FaPinterestP className="social-icon" />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer-text">
          &copy; {new Date().getFullYear()} Royal Chai. All rights reserved. 
          <span className="footer-divider">|</span>
          Brew the Royal Tradition
        </p>
      </footer>
    </div>
  );
}

export default App;