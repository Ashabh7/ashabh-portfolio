import { useEffect, useRef } from "react";
import {
  Code2,
  Layers3,
  Database,
  Wrench,
  ShieldCheck,
  UsersRound,
  Network,
  Table2,
  ArrowLeftRight,
} from "lucide-react";

import SpotlightCard from "../components/animations/SpotlightCard";
import "./Skills.css";

const skills = [
  {
    title: "Frontend",
    description: "Building interfaces and interactive experiences.",
    icon: Code2,
    technologies: [
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css" },
      { name: "JavaScript", logo: "javascript" },
      { name: "React", logo: "react" },
      { name: "TypeScript", logo: "typescript" },
    ],
  },
  {
    title: "Backend",
    description: "Developing server-side applications and APIs.",
    icon: Layers3,
    technologies: [
      { name: "Node.js", logo: "nodedotjs" },
      { name: "Express.js", logo: "express" },
      { name: "REST APIs", icon: Network },
      { name: "JWT", icon: ShieldCheck },
      { name: "RBAC", icon: UsersRound },
    ],
  },
  {
    title: "Database",
    description: "Working with relational and NoSQL databases.",
    icon: Database,
    technologies: [
      { name: "MongoDB", logo: "mongodb" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "SQL", icon: Table2 },
    ],
  },
  {
    title: "Tools",
    description: "Tools and services used in my development workflow.",
    icon: Wrench,
    technologies: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "Axios", icon: ArrowLeftRight },
      { name: "Vercel", logo: "vercel" },
      { name: "Render", logo: "render" },
    ],
  },
];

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

function TechItem({ name, logo, icon: Icon }) {
  return (
    <div className="skill-tech">
      <span className="skill-tech-logo">
        {logo ? (
          <img
            src={`https://cdn.simpleicons.org/${logo}`}
            alt=""
            loading="lazy"
            draggable="false"
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.nextElementSibling.style.display = "block";
            }}
          />
        ) : Icon ? (
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
        ) : null}

        <span style={{ display: logo || Icon ? "none" : "block" }}>
          {name.slice(0, 2).toUpperCase()}
        </span>
      </span>

      <span className="skill-tech-name">{name}</span>
    </div>
  );
}

function SkillCard({ skill }) {
  const { title, description, icon: Icon, technologies } = skill;

  return (
    <SpotlightCard
      className="skill-spotlight-card"
      {...spotlightSettings}
    >
      <div className="skill-card-content">
        <div className="skill-card-heading">
          <span className="skill-category-icon">
            <Icon size={21} />
          </span>

          <div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </div>

        <div className="skill-tech-list">
          {technologies.map((technology) => (
            <TechItem key={technology.name} {...technology} />
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
}

function Skills() {
  const carouselRef = useRef(null);
  const trackRef = useRef(null);

  const dragging = useRef(false);
  const pointerStart = useRef(0);
  const scrollStart = useRef(0);
  const animationFrame = useRef(null);
  const lastFrameTime = useRef(0);

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;

    if (!carousel || !track) return;

    const normalizeScroll = (position) => {
      const groupWidth = track.scrollWidth / 2;

      if (!groupWidth) return 0;

      return ((position % groupWidth) + groupWidth) % groupWidth;
    };

    const animate = (timestamp) => {
      if (!lastFrameTime.current) {
        lastFrameTime.current = timestamp;
      }

      const deltaTime = Math.min(
        (timestamp - lastFrameTime.current) / 1000,
        0.05
      );

      lastFrameTime.current = timestamp;

      if (!dragging.current) {
        const groupWidth = track.scrollWidth / 2;
        const speed = groupWidth / 32;

        carousel.scrollLeft = normalizeScroll(
          carousel.scrollLeft + speed * deltaTime
        );
      }

      animationFrame.current = requestAnimationFrame(animate);
    };

    animationFrame.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame.current);
      lastFrameTime.current = 0;
    };
  }, []);

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const carousel = carouselRef.current;

    if (!carousel) return;

    dragging.current = true;
    pointerStart.current = event.clientX;
    scrollStart.current = carousel.scrollLeft;

    carousel.setPointerCapture(event.pointerId);
    carousel.classList.add("is-dragging");
  };

  const handlePointerMove = (event) => {
    if (!dragging.current) return;

    const carousel = carouselRef.current;
    const track = trackRef.current;

    if (!carousel || !track) return;

    const delta = event.clientX - pointerStart.current;
    const groupWidth = track.scrollWidth / 2;

    if (!groupWidth) return;

    const nextPosition = scrollStart.current - delta;

    carousel.scrollLeft =
      ((nextPosition % groupWidth) + groupWidth) % groupWidth;
  };

  const handlePointerUp = (event) => {
    const carousel = carouselRef.current;

    if (!dragging.current) return;

    dragging.current = false;

    carousel?.classList.remove("is-dragging");

    if (carousel?.hasPointerCapture(event.pointerId)) {
      carousel.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section className="skills section-block" id="skills">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <h2>
              Skills & <span>technologies.</span>
            </h2>
          </div>

          <p className="section-aside">
            Technologies I've used while learning and building projects.
          </p>
        </div>
      </div>

      <div
        className="skills-carousel"
        ref={carouselRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={() => {
          dragging.current = false;
          carouselRef.current?.classList.remove("is-dragging");
        }}
      >
        <div className="skills-track" ref={trackRef}>
          {[0, 1].map((group) => (
            <div
              className="skills-card-group"
              key={group}
              aria-hidden={group === 1}
            >
              {skills.map((skill) => (
                <div className="skills-card-item" key={skill.title}>
                  <SkillCard skill={skill} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;