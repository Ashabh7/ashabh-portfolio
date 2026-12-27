import { ArrowUp } from "lucide-react";

import "./Footer.css";
import SpotlightCard from "./animations/SpotlightCard";

function Footer() {
  const spotlightSettings = {
    theme: "dark",
    spotlightColor: "#e8ebf1",
    intensity: 0.18,
    spotlightSize: 240,
    softness: 0.7,
    shape: "circle",
    borderGlow: 0.6,
    proximity: 80,
    smoothing: 0.3,
    grain: 0,
    ambient: false,
    flare: true,
  };

  const socialLinks = [
    {
      name: "WhatsApp",
      href: "https://wa.me/917994025421",
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M12.04 2C6.52 2 2.03 6.48 2.03 12c0 1.77.47 3.43 1.3 4.87L2 22l5.27-1.38A9.96 9.96 0 0 0 12.04 22C17.56 22 22.05 17.52 22.05 12S17.56 2 12.04 2Zm0 18.3c-1.53 0-3.03-.41-4.33-1.19l-.31-.18-3.13.82.84-3.05-.2-.32A8.27 8.27 0 1 1 12.04 20.3Zm4.54-6.2c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.39.11-.52.11-.11.25-.3.38-.44.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.38-.78-1.89-.21-.5-.42-.43-.57-.44h-.48c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12s.91 2.46 1.04 2.63c.13.17 1.79 2.73 4.33 3.83.6.26 1.07.42 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.48-.29Z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/ash.abh/",
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: "Email",
      href: "mailto:mohdashabh@gmail.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com/Ashabh7",
      icon: (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .71 2.07.51 2.58.39.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.14a10.64 10.64 0 0 1 5.57 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.62 5.24-5.11 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ashabh/",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.6h.1A4 4 0 0 1 16.8 8c4 0 4.7 2.6 4.7 6V21h-3.8v-6.2c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.5V9Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="footer">
      <SpotlightCard
        className="footer-main-card"
        {...spotlightSettings}
        style={{
          "--spotlight-card-surface": "#242425",
          "--spotlight-card-border": "rgba(190, 198, 210, 0.25)",
          background: "linear-gradient(135deg, #6f7176, #242425 50%, #84878d)",
        }}
      >
        <div className="footer-content">
          <div className="footer-brand-group">
            <a className="footer-brand" href="#home">
              ASHABH<span>.</span>
            </a>

            <p>FULL STACK DEVELOPER</p>
          </div>

          <div className="footer-socials">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="footer-social-link"
                aria-label={social.name}
                title={social.name}
                target={social.name === "Email" ? undefined : "_blank"}
                rel={
                  social.name === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
              >
                <SpotlightCard
                  className="footer-social-card"
                  {...spotlightSettings}
                  intensity={0.12}
                  spotlightSize={100}
                  style={{
                    "--spotlight-card-surface": "#242425",
                    "--spotlight-card-border": "rgba(190, 198, 210, 0.22)",
                    background:
                      "linear-gradient(145deg, #44464a, #222325 55%, #35373b)",
                  }}
                >
                  <span className="footer-social-icon">{social.icon}</span>
                </SpotlightCard>
              </a>
            ))}
          </div>

          <a href="#home" className="footer-top-link" aria-label="Back to top">
            <SpotlightCard
              className="footer-top-card"
              {...spotlightSettings}
              intensity={0.14}
              spotlightSize={120}
              style={{
                "--spotlight-card-surface": "#1c1d1f",
                "--spotlight-card-border": "rgba(190, 198, 210, 0.25)",
                background:
                  "linear-gradient(145deg, #44464a, #222325 55%, #35373b)",
              }}
            >
              <span className="footer-top-icon">
                <ArrowUp size={23} strokeWidth={1.8} />
              </span>
            </SpotlightCard>
          </a>
        </div>
      </SpotlightCard>
    </footer>
  );
}

export default Footer;