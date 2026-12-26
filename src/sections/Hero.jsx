import HoloMosaic from "../components/animations/HoloMosaic";
import HalftoneReveal from "../components/animations/HalftoneReveal";
import DepthText from "../components/animations/DepthText";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* BACKGROUND */}
      <HoloMosaic
        className="hero-holo"
        color="#120f17"
        speed={0.5}
        intensity={1.25}
        mouseInteraction={true}
      />

      {/* TOP HALF */}
      <div className="hero-top">
        <DepthText
          text="Ashabh"
          layers={34}
          depth={2.4}
          depthColor="#343B46"
          gradientDepth={false}
          hoverPush={0.5}
          float={false}
          tilt={7.5}
          pointerTracking
          smoothing={0.14}
          perspective={900}
          autoOrbit
          orbitSpeed={0.35}
          fontSize="clamp(5rem, 20vw, 20rem)"
          fontWeight={900}
          shadow
          outline={false}
          intro
          faceColor="#AEB6C2"
        />
      </div>

      {/* BOTTOM HALF */}
      <div className="hero-bottom">

        {/* LEFT */}
        <div className="hero-bottom-left">
          <DepthText
            text="Full-Stack"
            layers={34}
            depth={2.4}
            depthColor="#fcfdff"
            gradientDepth={false}
            hoverPush={0.5}
            float={false}
            tilt={7.5}
            pointerTracking
            smoothing={0.14}
            perspective={900}
            autoOrbit
            orbitSpeed={0.35}
            fontSize="clamp(1.2rem, 3.5vw, 3.5rem)"
            fontWeight={900}
            shadow
            outline={false}
            intro
            faceColor="#000000"
          />
        </div>

        {/* CENTER */}
        <div className="hero-bottom-center">
          <HalftoneReveal
            src="./ashabh-bg.png"
            mode="mono"
            shape="dot"
            cellSize={6}
            angle={45}
            inkColor="#f4f1ea"
            paperColor="#0b0b0c"
            revealRadius={160}
            dotScale={1}
            contrast={1.1}
            brightness={0}
            invert={false}
            roughness={0}
            misregistration={0}
            fit="cover"
            accentColor="#ff4f2a"
            softness={0.6}
            linger={1.2}
            reverse={false}
            wander={false}
            clickBurst
            intro
          />
        </div>

        {/* RIGHT */}
        <div className="hero-bottom-right">
          <DepthText
            text="Developer"
            layers={34}
            depth={2.4}
            depthColor="#fcfdff"
            gradientDepth={false}
            hoverPush={0.5}
            float={false}
            tilt={7.5}
            pointerTracking
            smoothing={0.14}
            perspective={900}
            autoOrbit
            orbitSpeed={0.35}
            fontSize="clamp(1.2rem, 3.5vw, 3.5rem)"
            fontWeight={900}
            shadow
            outline={false}
            intro
            faceColor="#000000"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;