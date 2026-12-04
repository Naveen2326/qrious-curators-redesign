
import { ArrowUpRight, Sparkles, Target, Layers } from "lucide-react";
import "../styles/about.css";

function About() {
  return (
    <section className="about section" id="about">
      <div className="container">

        <div className="about-heading">
          <div className="about-label">
            <span className="about-label-dot"></span>
            01 / ABOUT THE STUDIO
          </div>

          <h2 className="about-title">
            We see things
            <br />
            <span className="about-title-outline">differently.</span>
            <span className="about-title-accent"> And create</span>
            <br />
            <span className="about-title-accent">meaningfully.</span>
          </h2>
        </div>

        <div className="about-content">

          <div className="about-visual">
            <div className="about-visual-top">
              <span>CREATIVITY IN MOTION</span>
              <Sparkles size={19} />
            </div>

            <div className="about-visual-main">
              <div className="about-orbit orbit-one"></div>
              <div className="about-orbit orbit-two"></div>
              <div className="about-orbit orbit-three"></div>

              <div className="about-center">
                <span>Q.</span>
              </div>

              <span className="about-floating floating-one">IDEAS</span>
              <span className="about-floating floating-two">DESIGN</span>
              <span className="about-floating floating-three">IMPACT</span>
            </div>

            <div className="about-visual-bottom">
              <span>CURIOUS BY NATURE.</span>
              <span>CREATIVE BY DESIGN.</span>
            </div>
          </div>

          <div className="about-info">
            <span className="about-small-label">A LITTLE ABOUT US</span>

            <h3>
              Good ideas deserve
              <span> great execution.</span>
            </h3>

            <p className="about-description">
              We are a creative studio driven by curiosity,
              imagination and purpose. We bring strategy,
              design and technology together to create
              meaningful experiences that help brands stand out.
            </p>

            <p className="about-description secondary">
              From the first spark of an idea to the final
              digital experience, we believe every detail
              should have a reason and every project should
              make an impact.
            </p>

            <a href="#services" className="about-link">
              Explore our capabilities
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="about-bottom">
          <div className="about-stat">
            <span className="about-stat-number">01</span>
            <span className="about-stat-text">Curiosity first</span>
          </div>

          <div className="about-stat">
            <span className="about-stat-number"><Target size={30} /></span>
            <span className="about-stat-text">Purpose driven</span>
          </div>

          <div className="about-stat">
            <span className="about-stat-number"><Layers size={30} /></span>
            <span className="about-stat-text">Ideas into reality</span>
          </div>

          <div className="about-bottom-note">
            Different thinking.
            <br />
            Better possibilities.
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
