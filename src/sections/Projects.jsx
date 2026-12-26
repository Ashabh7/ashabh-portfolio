import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";

import "./Projects.css";
import SpotlightCard from "../components/animations/SpotlightCard";

const projects = [
  {
    name: "Ding!",
    category: "FOOD ORDERING PLATFORM",
    description:
      "A food-ordering and restaurant-management project built to connect the customer experience with restaurant-side workflows.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "RBAC",
      "REST API",
    ],
    github: "https://github.com/Ashabh7/ding-frontend",
    live: "https://ding-snowy.vercel.app/",
    image: "/projects/ding.png",
  },
  {
    name: "Blog App",
    category: "FULL-STACK WEB APP",
    description:
      "A blog platform with authentication and post management. Users can create, edit, and delete their own posts while reading published content.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Ashabh7/Mern_Blogs_App_Frontend",
    live: "https://blogosphere-mu-two.vercel.app/",
    image: "/projects/blog.png",
  },
  {
    name: "Sweety",
    category: "HEALTH TRACKING APPLICATION",
    description:
      "A full-stack blood glucose tracking application that allows users to record, manage and monitor their glucose readings, with secure authentication, input validation and reporting features.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "REST API",
      "JWT",
      "Axios",
    ],
    github: "https://github.com/Ashabh7/sweety-blood-glucose-tracker",
    live: null,
    image: "/projects/sweety.png",
  },
  {
    name: "Expense Tracker",
    category: "FINANCE TRACKING APP",
    description:
      "An expense-tracking application built to record expenses and retrieve information through a backend API.",
    stack: ["React", "Express", "MongoDB", "REST API"],
    github: "https://github.com/Ashabh7/expense-tracker-frontend",
    live: "https://expense-tracker-frontend-nu-drab.vercel.app/",
    image: "/projects/expense.png",
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const firstSetRef = useRef(null);

  const positionRef = useRef(0);
  const velocityRef = useRef(0);

  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
  });

  const suppressClickRef = useRef(false);

  // Continuous movement, momentum and infinite looping
  useEffect(() => {
    let frame;
    let previousTime = 0;

    const speed = 35;
    const friction = 0.94;

    const animate = (time) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;

      const track = trackRef.current;
      const firstSet = firstSetRef.current;

      if (!track || !firstSet) {
        frame = requestAnimationFrame(animate);
        return;
      }

      const setWidth = firstSet.offsetWidth;

      if (!setWidth) {
        frame = requestAnimationFrame(animate);
        return;
      }

      if (!dragRef.current.active) {
        if (Math.abs(velocityRef.current) > 0.015) {
          positionRef.current += velocityRef.current * delta * 1000;

          velocityRef.current *= Math.pow(friction, delta * 60);
        } else {
          velocityRef.current = 0;

          if (selectedProject === null) {
            positionRef.current -= speed * delta;
          }
        }
      }

      // Keep position inside the duplicated track.
      positionRef.current =
        ((positionRef.current % setWidth) + setWidth) % setWidth;

      positionRef.current -= setWidth;

      track.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [selectedProject]);

  // Begin dragging
  function handlePointerDown(event) {
    if (event.button !== undefined && event.button !== 0) return;

    if (event.target.closest("a, button")) return;

    event.currentTarget.setPointerCapture(event.pointerId);

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: performance.now(),
      moved: false,
    };

    velocityRef.current = 0;
    suppressClickRef.current = false;

    setIsDragging(true);
  }

  // Track pointer movement
  function handlePointerMove(event) {
    const drag = dragRef.current;

    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const now = performance.now();
    const deltaX = event.clientX - drag.lastX;
    const deltaTime = now - drag.lastTime;

    if (Math.abs(event.clientX - drag.startX) > 5) {
      drag.moved = true;
      suppressClickRef.current = true;
    }

    positionRef.current += deltaX;

    if (deltaTime > 0) {
      velocityRef.current = (deltaX / deltaTime) * 0.85;
    }

    drag.lastX = event.clientX;
    drag.lastTime = now;
  }

  // Release pointer
  function handlePointerUp(event) {
    const drag = dragRef.current;

    if (!drag.active || drag.pointerId !== event.pointerId) return;

    dragRef.current.active = false;
    dragRef.current.pointerId = null;

    setIsDragging(false);

    if (viewportRef.current?.hasPointerCapture(event.pointerId)) {
      viewportRef.current.releasePointerCapture(event.pointerId);
    }

    // Prevent accidental card selection after dragging.
    if (drag.moved) {
      suppressClickRef.current = true;

      requestAnimationFrame(() => {
        suppressClickRef.current = false;
      });
    }
  }

  function handleProjectClick(projectId) {
    if (suppressClickRef.current) return;

    setSelectedProject((current) =>
      current === projectId ? null : projectId
    );
  }

  function renderProjects(copyIndex) {
    return projects.map((project, index) => {
      const projectId = `${copyIndex}-${index}`;
      const isSelected = selectedProject === projectId;

      return (
        <div
          key={projectId}
          className={`project-slide ${isSelected ? "is-selected" : ""}`}
          onClick={() => handleProjectClick(projectId)}
        >
          <SpotlightCard
            className="project-card"
            theme="dark"
            spotlightColor="#e8ebf1"
            intensity={0.18}
            spotlightSize={280}
            softness={0.7}
            shape="circle"
            borderGlow={0.6}
            proximity={80}
            smoothing={0.3}
            grain={0}
            ambient={false}
            flare
            style={{
              "--spotlight-card-surface": "#242425",
              "--spotlight-card-border":
                "rgba(190, 198, 210, 0.25)",
            }}
          >
            <article className="project-card-inner">
              <div className="project-visual">
                <img
                  src={project.image}
                  alt={`${project.name} project screenshot`}
                  className="project-image"
                  loading="lazy"
                  draggable="false"
                />
              </div>

              <div className="project-content">
                <div className="project-overline">
                  <span>{project.category}</span>
                </div>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="tag-list">
                  {project.stack.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.live && (
                    <a
                      className="project-link-primary"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  <a
                    className="project-link-secondary"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <Code2 size={16} />
                    Source Code
                  </a>
                </div>
              </div>
            </article>
          </SpotlightCard>
        </div>
      );
    });
  }

  return (
    <section className="projects section-block" id="projects">
      <div className="projects-content section-wrap">
        <div className="section-heading">
          <h2>
            Things I've <span>built.</span>
          </h2>
        </div>
      </div>

      <div
        ref={viewportRef}
        className={`project-carousel ${isDragging ? "is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
      >
        <div className="project-track" ref={trackRef}>
          <div className="project-set" ref={firstSetRef}>
            {renderProjects(0)}
          </div>

          <div className="project-set" aria-hidden="true">
            {renderProjects(1)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;