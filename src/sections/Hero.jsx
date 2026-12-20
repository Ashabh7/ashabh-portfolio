import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import HoloMosaic from "../components/HoloMosaic";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <HoloMosaic
        className="hero-holo"
        color="#120f17"
        speed={0.5}
        intensity={1.25}
        mouseInteraction={true}
      />

      {/* <div className="hero-copy">
        <div className="availability">
          <span className="status-dot" />
          OPEN TO OPPORTUNITIES
        </div>

        <p className="eyebrow">FULL-STACK DEVELOPER · KERALA, INDIA</p>

        <h1>
          Hi, I'm Ashabh.
          <br />
          <span>I build for the web.</span>
        </h1>

        <p className="hero-intro">
          I'm a developer focused on building practical, user-friendly web
          experiences with the MERN stack — from clean interfaces to working
          APIs.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowDownRight size={17} />
          </a>

          <a className="button button-quiet" href="#contact">
            Get in touch <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="hero-meta">
          <span>
            <b>03</b> Featured projects
          </span>

          <span className="meta-divider" />

          <span>
            <b>MERN</b> Main stack
          </span>
        </div>
      </div> */}
      {/* 
      <a className="scroll-cue" href="#projects">
        <span />
        SCROLL TO EXPLORE
      </a> */}
    </section>
  );
}

export default Hero;
