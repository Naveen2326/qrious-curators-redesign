
import {
  ArrowUpRight,
  Search,
  Compass,
  PenTool,
  Rocket
} from "lucide-react";

import "../styles/process.css";

const steps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "UNDERSTAND THE WHY",
    description:
      "We begin by understanding your business, audience, vision and challenges to discover what makes your brand unique.",
    icon: Search
  },
  {
    number: "02",
    title: "Strategize",
    subtitle: "PLAN THE DIRECTION",
    description:
      "We turn insights into a clear creative direction and build a strategy that connects your goals with the right audience.",
    icon: Compass
  },
  {
    number: "03",
    title: "Create",
    subtitle: "BRING IDEAS TO LIFE",
    description:
      "Our team transforms the strategy into thoughtful designs, engaging content and meaningful digital experiences.",
    icon: PenTool
  },
  {
    number: "04",
    title: "Deliver",
    subtitle: "MAKE IT HAPPEN",
    description:
      "We refine, test and deliver the final experience, making sure every detail works as beautifully as it looks.",
    icon: Rocket
  }
];

function Process() {
  return (
    <section className="process section" id="process">
      <div className="container">

        <div className="process-header">
          <div>
            <div className="process-label">
              <span></span>
              04 / HOW WE WORK
            </div>

            <h2 className="process-title">
              A little thought.
              <br />
              <span>A lot of impact.</span>
            </h2>
          </div>

          <div className="process-intro">
            <span className="process-star">✳</span>
            <p>
              Great work doesn't happen by accident.
              It takes curiosity, collaboration and
              a process built around meaningful ideas.
            </p>
          </div>
        </div>

        <div className="process-timeline">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="process-step" key={step.number}>
                <div className="process-step-top">
                  <span className="process-number">{step.number}</span>

                  <div className="process-icon">
                    <Icon size={27} strokeWidth={1.5} />
                  </div>

                  <span className="process-step-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="process-content">
                  <span className="process-subtitle">
                    {step.subtitle}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="process-footer">
          <span>OUR APPROACH</span>
          <p>Thoughtful process. Meaningful outcomes.</p>
          <a href="#contact">
            LET'S WORK TOGETHER <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Process;
