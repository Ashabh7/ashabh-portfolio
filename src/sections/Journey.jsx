import React from "react";
import "./Journey.css";
import SpotlightCard from "../components/animations/SpotlightCard";

const education = [
  {
    label: "UNDERGRADUATE",
    title: "B.Sc. Computer Science",
    institution: "MES College of Arts and Science",
    detail: "Kannur University",
    height: 230,
  },
  {
    label: "HIGHER SECONDARY",
    title: "Computer Science",
    institution: "Mambaram Higher Secondary School",
    detail: "2017 – 2019",
    height: 230,
  },
  {
    label: "SECONDARY EDUCATION",
    title: "SSLC",
    institution: "Kadachira Higher Secondary School",
    detail: "",
    height: 210,
  },
];

const spotlightStyle = {
  "--spotlight-card-surface": "#242425",
  "--spotlight-card-border": "rgba(190, 198, 210, 0.25)",
  background: `linear-gradient(
    135deg,
    #6f7176,
    #242425 50%,
    #84878d
  )`,
  border: "1px solid rgba(190, 198, 210, 0.25)",
  padding: 0,
  borderRadius: "1.2rem",
  boxSizing: "border-box",
};

function Journey() {
  return (
    <section className="journey section-wrap section-block" id="journey">
      <div className="section-heading">
        <div>
          <h2>
            Experience & <span>education.</span>
          </h2>
        </div>

        <p className="journey-intro">
          A journey shaped by hands-on experience, continuous learning and
          building things along the way.
        </p>
      </div>

      <div className="journey-grid">

        {/* LEFT SIDE - EXPERIENCE */}

        <div className="journey-left">
          <div className="journey-column-heading">
            <span className="journey-heading-line" />
            <h3>Experience</h3>
          </div>

          <div className="journey-left-content">

            {/* PROFESSIONAL TRAINING */}

            <p className="journey-subheading">
              PROFESSIONAL TRAINING
            </p>

            <SpotlightCard
              className="journey-reflective-card"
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
                ...spotlightStyle,
                height: 310,
              }}
            >
              <div className="journey-reflective-content">
                <div className="journey-reflective-top">
                  <span>DEVELOPMENT TRAINING</span>
                  <span className="journey-reflective-status">
                    COMPLETED
                  </span>
                </div>

                <div className="journey-reflective-main">
                  <p className="journey-reflective-company">
                    AVODHA INSTITUTE
                  </p>

                  <h4>MERN Stack Development Training</h4>

                  <p className="journey-reflective-description">
                    Practical training in full-stack web development, working
                    with React, Node.js, Express.js and MongoDB through
                    hands-on projects.
                  </p>

                  <div className="journey-reflective-tech">
                    <span>React</span>
                    <span>Node.js</span>
                    <span>Express</span>
                    <span>MongoDB</span>
                  </div>
                </div>

                <div className="journey-reflective-footer">
                  <span>FULL STACK DEVELOPMENT</span>
                  <span>COMPLETED</span>
                </div>
              </div>
            </SpotlightCard>

            {/* PROFESSIONAL EXPERIENCE */}

            <SpotlightCard
              className="journey-reflective-card experience-card"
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
                ...spotlightStyle,
                height: 370,
              }}
            >
              <div className="journey-reflective-content">
                <div className="journey-reflective-top">
                  <span>STORE OPERATIONS</span>

                  <span className="journey-reflective-status">
                    PREVIOUS ROLE
                  </span>
                </div>

                <div className="journey-reflective-main">
                  <p className="journey-reflective-company">
                    CHICKART
                  </p>

                  <h4>Store Manager</h4>

                  <p className="journey-reflective-description">
                    Managed daily store operations in a fast-paced food-service
                    environment, overseeing team coordination, customer
                    service, billing and inventory.
                  </p>

                  <div className="journey-reflective-highlights">
                    <div>
                      <strong>16</strong>
                      <span>Team members</span>
                    </div>

                    <div>
                      <strong>170–200</strong>
                      <span>Daily orders</span>
                    </div>
                  </div>
                </div>

                <div className="journey-reflective-footer">
                  <span>THALASSERY, KERALA</span>
                  <span>AUG 2025 — OCT 2026</span>
                </div>
              </div>
            </SpotlightCard>

          </div>
        </div>

        {/* RIGHT SIDE - EDUCATION */}

        <div className="journey-right">
          <div className="journey-column-heading">
            <span className="journey-heading-line" />
            <h3>Education</h3>
          </div>

          <div className="journey-right-content">
            <div className="education-list">
              {education.map((item) => (
                <SpotlightCard
                  key={item.label}
                  className="journey-reflective-card education-reflective-card"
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
                    ...spotlightStyle,
                    height: item.height,
                  }}
                >
                  <div className="journey-reflective-content">
                    <div className="journey-reflective-top">
                      <span>{item.label}</span>

                      <span className="journey-reflective-status">
                        EDUCATION
                      </span>
                    </div>

                    <div className="journey-reflective-main education-reflective-main">
                      <h4>{item.title}</h4>

                      <p className="journey-reflective-description">
                        {item.institution}
                      </p>

                      {item.detail && (
                        <p className="education-reflective-detail">
                          {item.detail}
                        </p>
                      )}
                    </div>

                    <div className="journey-reflective-footer">
                      <span>ACADEMIC BACKGROUND</span>
                      <span>{item.label}</span>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Journey;