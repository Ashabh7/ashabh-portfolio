import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import HoloMosaic from "../components/animations/HoloMosaic";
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
    </section>
  );
}

export default Hero;

