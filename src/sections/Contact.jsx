import { ArrowUpRight, Mail } from "lucide-react";

import "./Contact.css";
import SpotlightCard from "../components/animations/SpotlightCard";
import BlurText from "../components/animations/BlurText";

// GitHub brand icon
function GithubMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

// LinkedIn brand icon
function LinkedinMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.44 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.01 10.74h-2.97v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.19V9h2.85v1.29h.04c.4-.74 1.37-1.53 2.82-1.53 3.01 0 3.55 1.98 3.55 4.55v5.14Z" />
    </svg>
  );
}

// WhatsApp brand icon
function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.87 11.87 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.59 5.96L.06 24l6.28-1.65a11.9 11.9 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.91a11.84 11.84 0 0 0-3.46-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.46 4.45-9.91 9.92-9.91a9.85 9.85 0 0 1 7.01 2.91 9.86 9.86 0 0 1 2.9 7.01c0 5.46-4.45 9.91-9.92 9.91Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.68-1.64-.93-2.24-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
    </svg>
  );
}

function Contact() {
  const contactLinks = [
    {
      label: "EMAIL",
      value: "mohdashabh@gmail.com",
      description: "Drop a message",
      href: "mailto:mohdashabh@gmail.com",
      icon: Mail,
      external: false,
    },
    {
      label: "WHATSAPP",
      value: "+91 7994025421",
      description: "Let's chat directly",
      href: "https://wa.me/917994025421",
      icon: WhatsAppMark,
      external: true,
    },
    {
      label: "GITHUB",
      value: "github.com/Ashabh7",
      description: "Explore my projects",
      href: "https://github.com/Ashabh7",
      icon: GithubMark,
      external: true,
    },
    {
      label: "LINKEDIN",
      value: "Muhammed Ashabh K P",
      description: "Let's connect",
      href: "https://www.linkedin.com/in/ashabh/",
      icon: LinkedinMark,
      external: true,
    },
  ];

  const spotlightSettings = {
    theme: "dark",
    spotlightColor: "#e8ebf1",
    intensity: 0.18,
    spotlightSize: 280,
    softness: 0.7,
    shape: "circle",
    borderGlow: 0.6,
    proximity: 80,
    smoothing: 0.3,
    grain: 0,
    ambient: false,
    flare: true,
  };

  return (
    <section className="contact section-wrap section-block" id="contact">
      <SpotlightCard
        className="contact-main-card"
        {...spotlightSettings}
        style={{
          "--spotlight-card-surface": "#242425",
          "--spotlight-card-border": "rgba(190, 198, 210, 0.25)",
          background:
            "linear-gradient(135deg, #6f7176, #242425 50%, #84878d)",
        }}
      >
        <div className="contact-card-content">
          {/* INTRO */}

          <div className="contact-intro">
            <p className="contact-eyebrow">
              HAVE A ROLE OR PROJECT IN MIND?
            </p>

            <BlurText
              text="LET'S BUILD SOMETHING GREAT."
              effect="blur"
              animateBy="words"
              direction="top"
              staggerFrom="start"
              trigger="view"
              delay={200}
              stepDuration={0.35}
              blur={10}
              distance={40}
              className="contact-heading"
            />

            <p className="contact-description">
              I'm open to junior developer opportunities, internships and
              collaborations. Have something interesting in mind? Let's talk.
            </p>
          </div>

          {/* CONTACT CARDS */}

          <div className="contact-cards">
            {contactLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="contact-card-link"
                  aria-label={`${link.label}: ${link.value}`}
                >
                  <SpotlightCard
                    className="contact-link-card"
                    {...spotlightSettings}
                    intensity={0.14}
                    spotlightSize={200}
                    style={{
                      "--spotlight-card-surface": "#1c1d1f",
                      "--spotlight-card-border":
                        "rgba(190, 198, 210, 0.22)",
                      background:
                        "linear-gradient(145deg, #44464a, #222325 55%, #35373b)",
                    }}
                  >
                    <div className="contact-link-content">
                      <div className="contact-link-top">
                        <span className="contact-link-icon">
                          <Icon size={21} />
                        </span>

                        <ArrowUpRight
                          className="contact-link-arrow"
                          size={21}
                        />
                      </div>

                      <div className="contact-link-info">
                        <span className="contact-link-label">
                          {link.label}
                        </span>

                        <h3>{link.value}</h3>

                        <p>{link.description}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              );
            })}
          </div>

          {/* FOOTER */}

          <div className="contact-footer">
            <div className="contact-availability">
              <span className="availability-dot" />
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}

export default Contact;