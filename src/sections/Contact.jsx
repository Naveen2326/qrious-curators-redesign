
import {
  ArrowUpRight,
  Mail,
  MessageCircle
} from "lucide-react";

import "../styles/contact.css";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">

        <div className="contact-top">
          <span className="contact-label">
            <span></span>
            05 / LET'S CONNECT
          </span>

          <span className="contact-top-note">
            HAVE SOMETHING IN MIND? WE'RE LISTENING.
          </span>
        </div>

        <div className="contact-content">

          <div className="contact-heading">
            <p className="contact-eyebrow">YOUR NEXT BIG IDEA STARTS HERE.</p>

            <h2>
              Have a good idea?
              <br />
              <span>Let's make it</span>
              <br />
              <span className="contact-outline">happen.</span>
            </h2>
          </div>

          <div className="contact-bottom">

            <div className="contact-message">
              <div className="contact-message-icon">
                <MessageCircle size={23} />
              </div>

              <p>
                Every great project starts with a conversation.
                Tell us what you're imagining and let's create
                something meaningful together.
              </p>
            </div>

            <div className="contact-actions">
              <a href="mailto:hello@qriouscurators.com" className="contact-button">
                Start a conversation
                <ArrowUpRight size={21} />
              </a>

              <a
                href="mailto:hello@qriouscurators.com"
                className="contact-email"
              >
                <Mail size={15} />
                hello@qriouscurators.com
              </a>
            </div>

          </div>
        </div>

        <div className="contact-decoration">
          <span>GOOD IDEAS START WITH A CONVERSATION.</span>
          <span>QC — CREATIVE STUDIO</span>
          <span>LET'S MAKE SOMETHING MATTER. ↗</span>
        </div>

      </div>
    </section>
  );
}

export default Contact;
