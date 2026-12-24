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

  return (
    <footer className="footer">
      <SpotlightCard
        className="footer-main-card"
        {...spotlightSettings}
        style={{
          "--spotlight-card-surface": "#242425",
          "--spotlight-card-border": "rgba(190, 198, 210, 0.25)",
          background:
            "linear-gradient(135deg, #6f7176, #242425 50%, #84878d)",
        }}
      >
        <div className="footer-content">
          <div className="footer-brand-group">
            <a className="footer-brand" href="#home">
              ASHABH<span>.</span>
            </a>

            <p>FULL STACK DEVELOPER</p>
          </div>

          <a
            href="#home"
            className="footer-top-link"
            aria-label="Back to top"
          >
            <SpotlightCard
              className="footer-top-card"
              {...spotlightSettings}
              intensity={0.14}
              spotlightSize={120}
              style={{
                "--spotlight-card-surface": "#1c1d1f",
                "--spotlight-card-border":
                  "rgba(190, 198, 210, 0.25)",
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
