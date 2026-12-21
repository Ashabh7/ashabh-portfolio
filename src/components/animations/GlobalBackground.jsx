import { useEffect, useState } from "react";
import LiquidChrome from "./LiquidChrome";
import "./GlobalBackground.css";

function GlobalBackground() {
  const [supportsWebGL, setSupportsWebGL] = useState(null);

  useEffect(() => {
    let canvas;

    try {
      canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2");

      setSupportsWebGL(Boolean(gl));

      if (gl) {
        const loseContext = gl.getExtension("WEBGL_lose_context");
        loseContext?.loseContext();
      }
    } catch {
      setSupportsWebGL(false);
    }
  }, []);

  if (supportsWebGL === null) {
    return <div className="global-background global-background--mobile" />;
  }

  if (!supportsWebGL) {
    return <div className="global-background global-background--mobile" />;
  }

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