import LiquidChrome from './LiquidChrome';
import { useRendering } from '../../context/RenderingProvider';
import './GlobalBackground.css';

function GlobalBackground() {
  const { capabilities } = useRendering();

  const supportsWebGL2 = Boolean(
    capabilities?.available &&
    capabilities?.webgl?.webgl2
  );

  if (!supportsWebGL2) {
    return (
      <div
        className="global-background global-background--mobile"
        aria-hidden="true"
      />
    );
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
        maxDevicePixelRatio={3}
        pixelBudget={4.8e6}
        simulationScale={1}
      />
    </div>
  );
}

export default GlobalBackground;
