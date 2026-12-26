import "./About.css";

import PaperCrumple from "../components/animations/PaperCrumple";
import BlurText from "../components/animations/BlurText";
import SpotlightCard from "../components/animations/SpotlightCard";

import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";

function About() {
  return (
    <section className="about section-wrap section-block" id="about">
      <div className="about-content">

        {/* LEFT SIDE */}
        <div className="about-left">
          <SpotlightCard
            className="about-spotlight-card"
            theme="dark"
            spotlightColor="#e8ebf1"
            intensity={0.2}
            spotlightSize={280}
            softness={0.75}
            borderGlow={0.7}
            proximity={100}
            smoothing={0.25}
            ambient={false}
            flare
            grain={0.08}
          >
            <div className="about-text">
              <BlurText
                text="About Me."
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={200}
                stepDuration={0.35}
                blur={10}
                distance={50}
                className="about-blur-heading"
              />

              <BlurText
                text="Hey, I'm a Computer Science student from Kerala who enjoys building things for the web. I've been learning full-stack development with React, Node.js, Express and databases. Most of what I've learned so far has come from actually building projects, getting stuck, fixing bugs, and trying things until they work. I've built a few projects along the way, including a food ordering platform, a blog application and a blood glucose tracker. Each one has taught me something new, and I still have plenty more to learn. Right now, I'm working on improving my skills and looking for an opportunity where I can learn from other developers, contribute to real projects and grow as a developer."
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={200}
                stepDuration={0.35}
                blur={10}
                distance={50}
                className="about-blur-paragraph"
              />

              <a href="#contact" className="about-contact-button">
                <HugeiconsIcon
                  icon={Mail01Icon}
                  size={16}
                  strokeWidth={1.8}
                />
                Let's Talk
              </a>
            </div>
          </SpotlightCard>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">
          <div className="about-paper-stage">
            <PaperCrumple
              src="/ashabh-photo.jpg"
              alt="Ashabh portrait"
              width={400}
              height={400}
              initialOffsetX={0}
              initialOffsetY={0}
              sceneHeight="100%"
              releaseBehavior="restore"
              crumpleAmount={0.85}
              crumpleDuration={0.55}
              releaseDuration={0.4}
              foldCount={6}
              foldSharpness={0.6}
              wrinkleDepth={0.65}
              creaseStrength={0.18}
              paperColor="#f4f0e8"
              paperTexture={0.24}
              draggable
              returnToOrigin
              imageFit="contain"
              roughness={0.92}
              lightIntensity={1.8}
              lightAngle={-35}
              shadow
              shadowOpacity={0.16}
              dragRotation={10}
              dragRadius={5000}
              rotation={-4}
              seed={7}
              detail={64}
              disabled={false}
              className="about-paper"
            />
          </div>

          <div className="paper-drag-hint" aria-hidden="true">
            PULL
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;