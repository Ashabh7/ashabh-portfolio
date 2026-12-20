import { useCallback, useEffect, useRef } from "react";
import { Code2, Layers3, Database, Wrench } from "lucide-react";

import ReflectiveCard from "../components/animations/ReflectiveCard";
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
      { name: "REST APIs", initials: "API" },
      { name: "JWT", initials: "JWT" },
      { name: "RBAC", initials: "RBAC" },
    ],
  },
  {
    title: "Database",
    description: "Working with relational and NoSQL databases.",
    icon: Database,
    technologies: [
      { name: "MongoDB", logo: "mongodb" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "SQL", initials: "SQL" },
    ],
  },
  {
    title: "Tools",
    description: "Tools and services used in my development workflow.",
    icon: Wrench,
    technologies: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "Axios", initials: "AX" },
      { name: "Vercel", logo: "vercel" },
      { name: "Render", logo: "render" },
    ],
  },
];

function TechItem({ name, logo, initials }) {
  return (
    <div className="skill-tech">
      <span className="skill-tech-logo">
        {logo ? (
          <img
            src={`https://cdn.simpleicons.org/${logo}`}
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.nextElementSibling.style.display = "block";
            }}
          />
        ) : null}

        <span style={{ display: logo ? "none" : "block" }}>
          {initials || name.slice(0, 2).toUpperCase()}
        </span>
      </span>

      <span className="skill-tech-name">{name}</span>
    </div>
  );
}

function SkillCard({ skill }) {
  const { title, description, icon: Icon, technologies } = skill;

  return (
    <ReflectiveCard
      name={title}
      role={description}
      theme="dark"
      tint="#e8ebf1"
      metalness={1}
      roughness={0.3}
      shine={1}
      glare={0.5}
      warp={0.6}
      enableTilt
      tiltStrength={10}
      width={290}
      height={360}
      radius={20}
      className="skill-reflective-card"
      style={{
        width: "290px",
        height: "360px",
      }}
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
    </ReflectiveCard>
  );
}

function Skills() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const firstGroupRef = useRef(null);

  const positionRef = useRef(0);
  const loopWidthRef = useRef(0);
  const animationRef = useRef(null);

  const draggingRef = useRef(false);
  const hoveredRef = useRef(false);
  const pointerStartRef = useRef(0);
  const dragStartRef = useRef(0);

  const normalizePosition = useCallback(() => {
    const width = loopWidthRef.current;

    if (!width) return;

    while (positionRef.current <= -width) {
      positionRef.current += width;
    }

    while (positionRef.current > 0) {
      positionRef.current -= width;
    }
  }, []);

  const updatePosition = useCallback(() => {
    if (!trackRef.current) return;

    normalizePosition();

    trackRef.current.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;
  }, [normalizePosition]);

  // Measure the width of one complete group.
  useEffect(() => {
    const group = firstGroupRef.current;
    const track = trackRef.current;

    if (!group || !track) return;

    const measure = () => {
      const trackStyles = window.getComputedStyle(track);
      const gap = parseFloat(trackStyles.columnGap) || 0;

      loopWidthRef.current = group.getBoundingClientRect().width + gap;

      normalizePosition();
      updatePosition();
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(group);

    return () => observer.disconnect();
  }, [normalizePosition, updatePosition]);

  // Continuous automatic movement.
  useEffect(() => {
    let previousTime = 0;

    const speed = 28;

    const animate = (time) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;

      if (!draggingRef.current && !hoveredRef.current) {
        positionRef.current -= speed * delta;
        updatePosition();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [updatePosition]);

  // Mouse and touch dragging.
  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    draggingRef.current = true;

    pointerStartRef.current = event.clientX;
    dragStartRef.current = positionRef.current;

    viewportRef.current?.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;

    const difference = event.clientX - pointerStartRef.current;

    positionRef.current = dragStartRef.current + difference;

    updatePosition();
  };

  const handlePointerUp = (event) => {
    draggingRef.current = false;

    if (viewportRef.current?.hasPointerCapture(event.pointerId)) {
      viewportRef.current.releasePointerCapture(event.pointerId);
    }
  };

  const handlePointerEnter = () => {
    hoveredRef.current = true;
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
  };

  return (
    <section className="skills section-wrap section-block" id="skills">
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

      <div
        className="skills-carousel"
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        <div className="skills-carousel-track" ref={trackRef}>
          <div className="skills-carousel-group" ref={firstGroupRef}>
            {skills.map((skill) => (
              <SkillCard key={skill.title} skill={skill} />
            ))}
          </div>

          <div className="skills-carousel-group" aria-hidden="true">
            {skills.map((skill) => (
              <SkillCard key={`duplicate-${skill.title}`} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
