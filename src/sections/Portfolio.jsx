
import { ArrowUpRight } from "lucide-react";
import projects from "../data/projects";
import "../styles/portfolio.css";

function Portfolio() {
  return (
    <section className="portfolio section" id="work">
      <div className="container">

        <div className="portfolio-header">
          <div>
            <div className="portfolio-label">
              <span></span>
              03 / SELECTED WORK
            </div>

            <h2 className="portfolio-title">
              Ideas made
              <br />
              <span>visible.</span>
            </h2>
          </div>

          <div className="portfolio-intro">
            <span className="portfolio-intro-symbol">✳</span>
            <p>
              Every project begins with a question and ends
              with an experience. Here's a glimpse of what
              happens when creativity meets purpose.
            </p>
          </div>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card project-card-${index + 1}`}
              key={project.number}
            >
              <div className={`project-art ${project.style}`}>

                <div className="project-art-top">
                  <span>PROJECT / {project.number}</span>
                  <span>QC — STUDIO</span>
                </div>

                {project.style === "forma" && (
                  <div className="forma-art">
                    <div className="forma-symbol">F.</div>
                    <p>FORM FOLLOWS<br />FEELING.</p>
                    <span className="forma-line"></span>
                  </div>
                )}

                {project.style === "noir" && (
                  <div className="noir-art">
                    <span className="noir-small">NC. / CREATIVE DIRECTION</span>
                    <p>LESS<br />BUT<br /><span>BETTER.</span></p>
                    <div className="noir-circle"></div>
                  </div>
                )}

                {project.style === "terra" && (
                  <div className="terra-art">
                    <div className="terra-circle"></div>
                    <div className="terra-circle-inner"></div>
                    <p>BACK TO<br />NATURE.</p>
                    <span className="terra-caption">NATURAL LIVING / EST. 2026</span>
                  </div>
                )}

                <div className="project-art-bottom">
                  <span>{project.category}</span>
                  <span>↗</span>
                </div>

              </div>

              <div className="project-info">
                <div>
                  <span className="project-category">
                    {project.category} / {project.year}
                  </span>

                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>

                <a
                  href="#contact"
                  className="project-arrow"
                  aria-label={`Discuss a project like ${project.name}`}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="portfolio-footer">
          <span>GOOD IDEAS. GREAT EXECUTION.</span>
          <a href="#contact">
            HAVE A PROJECT FOR US?
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Portfolio;
