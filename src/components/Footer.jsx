
import {
  ArrowUpRight,
  ArrowUp,
  MoveUpRight
} from "lucide-react";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">

        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Qrious<span>.</span>
            </a>

            <p>
              We turn curious thinking into
              <br />
              meaningful creative experiences.
            </p>

            <a href="#contact" className="footer-contact-link">
              Let's create something
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <span className="footer-heading">EXPLORE</span>
              <a href="#home">Home</a>
              <a href="#about">About us</a>
              <a href="#services">Services</a>
              <a href="#work">Selected work</a>
            </div>

            <div className="footer-column">
              <span className="footer-heading">STUDIO</span>
              <a href="#process">Our process</a>
              <a href="#contact">Contact</a>
              <a href="mailto:hello@qriouscurators.com">
                Email us <MoveUpRight size={13} />
              </a>
            </div>
          </div>

          <a href="#home" className="footer-back-top">
            <ArrowUp size={20} />
            <span>BACK TO TOP</span>
          </a>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>© 2026 Qrious Curators. All rights reserved.</p>

          <p className="footer-bottom-center">
            INDEPENDENT THINKING. CREATIVE POSSIBILITIES.
          </p>

          <p>Made with Qrious Curators<span>✳</span></p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
