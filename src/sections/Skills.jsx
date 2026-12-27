import { Code2, Layers3, Database, Wrench } from "lucide-react";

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

      <div className="skills-carousel">
        <div className="skills-track">
          {[0, 1].map((group) => (
            <div
              className="skills-card-group"
              key={group}
              aria-hidden={group === 1}
            >
              {skills.map((skill) => (
                <div
                  className="skills-card-item"
                  key={skill.title}
                >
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