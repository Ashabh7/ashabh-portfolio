import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import "./Certifications.css";
import ReflectiveCard from "../components/animations/ReflectiveCard";

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certifications = [
    {
      title: "MERN Stack Developer Training",
      issuer: "Avodha Institutions",
      location: "Kochi, Kerala",
      description:
        "MERN Stack training covering frontend and backend web development.",
      images: [
        "/certificates/avodha-mern-1.jpg",
        "/certificates/avodha-mern-2.jpg",
      ],
    },
    {
      title: "MERN Stack Developer",
      issuer: "National Skill Development Corporation (NSDC)",
      location: "India",
      description: "MERN Stack development certification.",
      images: ["/certificates/nsdc-mern.jpg"],
    },
  ];

  useEffect(() => {
    if (!selectedCertificate) return;

    const previousOverflow = document.body.style.overflow;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCertificate]);

  const reflectiveSettings = {
    theme: "dark",
    metalness: 0.85,
    roughness: 0.4,
    blurStrength: 5,
    tint: "#e8ebf1",
    grayscale: 1,
    warp: 0.35,
    shine: 1.2,
    glare: 0.35,
    bevel: 3,
    radius: 24,
  };

  return (
    <>
      <section
        className="certifications section-wrap section-block"
        id="certifications"
      >
        <div className="section-heading">
          <div>
            <h2>
              My <span>certifications.</span>
            </h2>
          </div>

          <p className="section-aside">
            Credentials earned while developing my full-stack web development
            skills.
          </p>
        </div>

        <div className="certification-grid">
          {certifications.map((certificate) => (
            <div
              className="certification-item"
              key={certificate.issuer}
              onClick={() => setSelectedCertificate(certificate)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedCertificate(certificate);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View ${certificate.title} from ${certificate.issuer}`}
            >
              <ReflectiveCard
                className="certification-reflective"
                {...reflectiveSettings}
                tiltStrength={8}
                width="100%"
                height={390}
                enableTilt
                intro
              >
                <div className="certification-content">
                  <div className="certification-details">
                    <h3>{certificate.title}</h3>

                    <p className="certification-issuer">
                      {certificate.issuer}
                    </p>

                    <p className="certification-location">
                      {certificate.location}
                    </p>

                    <p className="certification-description">
                      {certificate.description}
                    </p>
                  </div>

                  <div className="certification-bottom">
                    <span>View certificate</span>
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </ReflectiveCard>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATE PREVIEW */}

      {selectedCertificate &&
        createPortal(
          <div
            className="certificate-modal"
            onClick={() => setSelectedCertificate(null)}
          >
            <div
              className="certificate-preview-wrapper"
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedCertificate.title} certificate`}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="certificate-modal-close"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
              >
                <X size={22} />
              </button>

              <ReflectiveCard
                className="certificate-preview-card"
                {...reflectiveSettings}
                tiltStrength={4}
                width="100%"
                height={620}
                enableTilt
                intro
              >
                <div className="certificate-preview-content">
                  {selectedCertificate.images.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${selectedCertificate.title} certificate, page ${
                        index + 1
                      }`}
                      className="certificate-preview-image"
                    />
                  ))}
                </div>
              </ReflectiveCard>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export default Certifications;
