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
        <div className="about-left">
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
              <p className="about-paragraph">
                I'm a Full-Stack developer from Kerala with a genuine curiosity for
                technology and a passion for turning ideas into functional web
                applications. I enjoy understanding how things work behind the
                scenes, solving problems and exploring different ways to build
                better digital experiences.

                <br /><br />

                My development journey has been driven by hands-on learning and
                building projects. I've worked with HTML, CSS, JavaScript and
                TypeScript on the frontend, using React to create interactive
                and responsive interfaces. On the backend, I've explored
                Node.js, Express.js and REST APIs, along with databases like
                MongoDB, PostgreSQL and SQL. I've also worked with JWT
                authentication, role-based access control (RBAC) and Axios to
                handle application communication and security.

                <br /><br />

                Beyond development, I'm familiar with Git and GitHub for
                version control, and platforms like Vercel and Render for
                deploying applications. One of my key projects is Ding!, a
                food-ordering platform where I've brought together several of
                these technologies to build customer-facing features and
                restaurant-side workflows.

                <br /><br />

                I believe the best way to learn is by building, experimenting
                and figuring things out along the way. I'm constantly working
                to improve my problem-solving skills, explore new technologies
                and become a better developer with every project I take on.
              </p>

              <a href="#contact" className="about-contact-button">
                <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.8} />
                Let's Talk
              </a>
            </div>
          </SpotlightCard>
        </div>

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