
import { ArrowUpRight, MoveDown } from "lucide-react";
import "../styles/hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-grid-bg"></div>

      <div className="container hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="hero-status-dot"></span>
            INDEPENDENT CREATIVE STUDIO
            <span className="hero-eyebrow-line"></span>
            EST. FOR IDEAS
          </div>

          <h1 className="hero-title">
            We make
            <br />
            <span className="hero-title-outline">ideas</span> matter
            <span className="hero-title-dot">.</span>
          </h1>

          <div className="hero-bottom">

            <p className="hero-description">
              We blend strategy, creativity and technology
              to build distinctive brands and digital
              experiences that leave a lasting impression.
            </p>

            <a href="#work" className="hero-button">
              <span>EXPLORE OUR WORK</span>
              <span className="hero-button-icon">
                <ArrowUpRight size={19} />
              </span>
            </a>

          </div>

          <div className="hero-bottom-note">
            <span>CREATIVITY WITH PURPOSE</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>

        </div>

        {/* Right Creative Visual */}
        <div className="hero-artwork">

          <div className="artwork-top-label">
            <span>THE POWER OF IDEAS</span>
            <span>01 — 04</span>
          </div>

          <div className="artwork-circle artwork-circle-one"></div>
          <div className="artwork-circle artwork-circle-two"></div>

          <div className="artwork-main-shape">
            <div className="artwork-shape-inner">
              <span className="artwork-symbol">Q.</span>
              <span className="artwork-shape-caption">
                THINK DIFFERENT.
                <br />
                CREATE FEARLESSLY.
              </span>
            </div>
          </div>

          <div className="artwork-star">✳</div>

          <div className="artwork-floating-card artwork-card-top">
            <span className="floating-card-number">01</span>
            <span>THINK</span>
          </div>

          <div className="artwork-floating-card artwork-card-bottom">
            <span className="floating-card-number">02</span>
            <span>CREATE</span>
          </div>

          <div className="artwork-vertical-text">
            IMAGINATION HAS NO LIMITS
          </div>

          <div className="artwork-bottom-label">
            <span>STRATEGY × DESIGN × DIGITAL</span>
          </div>

        </div>

      </div>

      {/* Bottom Scroll Indicator */}
      <a href="#about" className="hero-scroll-indicator">
        <span>DISCOVER MORE</span>
        <MoveDown size={16} />
      </a>

    </section>
  );
}

export default Hero;
