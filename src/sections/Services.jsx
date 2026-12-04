
import {
  ArrowUpRight,
  Palette,
  Code2,
  Megaphone,
  Lightbulb,
  Camera,
  Clapperboard
} from "lucide-react";

import "../styles/services.css";

const serviceItems = [
  {
    number: "01",
    title: "Brand Strategy",
    description:
      "We build meaningful brand identities that communicate your vision and create a lasting impression.",
    tags: ["Brand Identity", "Research", "Positioning"],
    icon: Lightbulb,
    category: "THINK"
  },
  {
    number: "02",
    title: "Creative Design",
    description:
      "We transform ideas into powerful visuals and engaging experiences that connect with people.",
    tags: ["UI/UX Design", "Graphic Design", "Visual Identity"],
    icon: Palette,
    category: "CREATE"
  },
  {
    number: "03",
    title: "Digital Development",
    description:
      "We create modern, responsive and high-performing digital experiences built for real users.",
    tags: ["Web Development", "Frontend", "Backend"],
    icon: Code2,
    category: "BUILD"
  },
  {
    number: "04",
    title: "Digital Marketing",
    description:
      "We help brands reach the right audience through thoughtful campaigns and digital communication.",
    tags: ["Social Media", "SEO", "Campaigns"],
    icon: Megaphone,
    category: "GROW"
  },
  {
    number: "05",
    title: "Photography",
    description:
      "We capture stories, products and moments through creative visual storytelling.",
    tags: ["Product", "Lifestyle", "Commercial"],
    icon: Camera,
    category: "CAPTURE"
  },
  {
    number: "06",
    title: "Video Production",
    description:
      "We turn stories into engaging visual content that brings brands and ideas to life.",
    tags: ["Brand Films", "Reels", "Editing"],
    icon: Clapperboard,
    category: "MOVE"
  }
];

function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">

        <div className="services-top">
          <div>
            <div className="services-label">
              <span></span>
              02 / WHAT WE DO
            </div>

            <h2 className="services-title">
              What we do.
              <br />
              <span>How we do it.</span>
            </h2>
          </div>

          <div className="services-intro">
            <span className="services-intro-mark">✳</span>
            <p>
              We combine creativity, strategy and technology
              to help ambitious brands turn possibilities
              into meaningful results.
            </p>
            <a href="#contact" className="services-cta">
              Have a project in mind?
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="services-grid">
          {serviceItems.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-category">
                    {service.category}
                  </span>
                </div>

                <div className="service-icon">
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="service-card-bottom">
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="service-arrow"
                    aria-label={`Discuss ${service.title}`}
                  >
                    <ArrowUpRight size={21} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="services-footer">
          <span>ONE STUDIO. MANY POSSIBILITIES.</span>
          <span>SCROLL TO EXPLORE <span className="services-footer-arrow">↓</span></span>
        </div>

      </div>
    </section>
  );
}

export default Services;
