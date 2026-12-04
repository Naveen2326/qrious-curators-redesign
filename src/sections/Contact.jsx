
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Send
} from "lucide-react";

import "../styles/contact.css";

function Contact() {
  const whatsappNumber = "91XXXXXXXXXX";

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
            <p className="contact-eyebrow">
              YOUR NEXT BIG IDEA STARTS HERE.
            </p>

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

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  "Hello Qrious Curators, I want to discuss a project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button"
              >
                Let's Talk on WhatsApp
                <ArrowUpRight size={21} />
              </a>

              <a
                href="mailto:hello@qriouscurators.com"
                className="contact-email"
              >
                <Mail size={15} />
                Send us an Email
              </a>

              <a
                href="mailto:hello@qriouscurators.com?subject=Project%20Enquiry"
                className="contact-email"
              >
                <Send size={15} />
                Send a Message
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
