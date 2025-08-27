import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="curtain-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Transform Your Space with
            <span className="highlight"> Premium Curtains</span>
          </h1>
          
          <p className="hero-subtitle">
            Discover our exquisite collection of luxury curtains, blinds, and window treatments 
            that bring elegance and comfort to your home.
          </p>
          
          <div className="hero-buttons">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-secondary">View Collection</button>
          </div>
          
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">✨</span>
              <span>Premium Quality</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🎨</span>
              <span>Custom Designs</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🚚</span>
              <span>Free Installation</span>
            </div>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="curtain-showcase">
            <div className="curtain-panel panel-1" data-curtain="classic">
              <div className="panel-popup">
                <div className="popup-image classic-curtain"></div>
                <div className="popup-content">
                  <h3>Classic Elegance</h3>
                  <p>Traditional luxury curtains with rich textures</p>
                </div>
              </div>
            </div>
            <div className="curtain-panel panel-2" data-curtain="modern">
              <div className="panel-popup">
                <div className="popup-image modern-curtain"></div>
                <div className="popup-content">
                  <h3>Modern Minimalist</h3>
                  <p>Sleek contemporary designs for modern homes</p>
                </div>
              </div>
            </div>
            <div className="curtain-panel panel-3" data-curtain="luxury">
              <div className="panel-popup">
                <div className="popup-image luxury-curtain"></div>
                <div className="popup-content">
                  <h3>Luxury Collection</h3>
                  <p>Premium fabrics with exquisite detailing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;