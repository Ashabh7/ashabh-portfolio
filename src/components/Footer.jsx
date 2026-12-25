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
      name: "X",
      href: "#",
      icon: (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.55L5.44 22H2.3l7.25-8.3L1.8 2h6.4l4.43 6.96L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.42L17.8 20Z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "#",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.6h.1A4 4 0 0 1 16.8 8c4 0 4.7 2.6 4.7 6V21h-3.8v-6.2c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.5V9Z" />
        </svg>
      ),
    },
    {
      name: "Indeed",
      href: "#",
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
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12h18M10 12v2h4v-2" />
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
                target="_blank"
                rel="noopener noreferrer"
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