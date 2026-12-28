import { useEffect, useRef } from "react";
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

const spotlightSettings = {
  theme: "dark",
  spotlightColor: "#e8ebf1",
  intensity: 0.18,
  spotlightSize: 280,
  softness: 0.7,
  shape: "circle",
  borderGlow: 0.6,
  proximity: 80,
  smoothing: 0.3,
  grain: 0,
  ambient: false,
  flare: true,
};

function ProjectCard({ project }) {
  return (
    <SpotlightCard
      className="project-card"
      {...spotlightSettings}
      style={{
        "--spotlight-card-surface": "#242425",
        "--spotlight-card-border": "rgba(190, 198, 210, 0.25)",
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
            >
              <Code2 size={16} />
              Source Code
            </a>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}

function Projects() {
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

    // Keep links clickable instead of starting a drag on them.
    if (event.target.closest("a, button")) return;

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
    <section className="projects section-block" id="projects">
      <div className="projects-content section-wrap">
        <div className="section-heading">
          <h2>
            Things I've <span>built.</span>
          </h2>
        </div>
      </div>

      <div
        className="projects-carousel"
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
        <div className="projects-track" ref={trackRef}>
          {[0, 1].map((group) => (
            <div
              className="projects-card-group"
              key={group}
              aria-hidden={group === 1}
            >
              {projects.map((project) => (
                <div className="project-slide" key={project.name}>
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;