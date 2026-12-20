import LiquidChrome from "./LiquidChrome";
import "./GlobalBackground.css";

function GlobalBackground() {
  return (
    <div className="global-background">
      <LiquidChrome
        color="#000000"
        speed={0.2}
        amplitude={0.3}
        detail={4}
        thickness={1}
        interactive
        frequencyX={3}
        frequencyY={3}
        depth={1}
        roughness={0.3}
        exposure={1}
        rippleStrength={1}
        rippleSize={1}
        tilt={1}
        intro
        lightMode={false}
      />
    </div>
  );
}

export default GlobalBackground;