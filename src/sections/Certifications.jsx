import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";

import "./Certifications.css";
import ReflectiveCard from "../components/animations/ReflectiveCard";

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [previewHeight, setPreviewHeight] = useState(320);

  const modalRef = useRef(null);
  const previewWrapperRef = useRef(null);
  const previewContentRef = useRef(null);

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

  // =================================
  // MODAL HEIGHT CALCULATION
  // =================================

  function updatePreviewHeight() {
    const content = previewContentRef.current;
    const modal = modalRef.current;

    if (!content || !modal) return;

    const images = Array.from(content.querySelectorAll("img"));

    if (
      !images.length ||
      !images.every(
        (image) => image.complete && image.naturalWidth > 0
      )
    ) {
      return;
    }

    const contentStyle = window.getComputedStyle(content);

    const paddingTop = parseFloat(contentStyle.paddingTop) || 0;
    const paddingBottom = parseFloat(contentStyle.paddingBottom) || 0;
    const gap = parseFloat(contentStyle.rowGap) || 0;

    const horizontalPadding =
      (parseFloat(contentStyle.paddingLeft) || 0) +
      (parseFloat(contentStyle.paddingRight) || 0);

    const imageWidth = content.clientWidth - horizontalPadding;

    if (imageWidth <= 0) return;

    // Calculate the actual rendered height of every certificate.
    const imagesHeight = images.reduce((total, image) => {
      const aspectRatio = image.naturalHeight / image.naturalWidth;

      return total + imageWidth * aspectRatio;
    }, 0);

    // Total content height including spacing and padding.
    const totalContentHeight =
      imagesHeight +
      paddingTop +
      paddingBottom +
      gap * (images.length - 1);

    // Available modal height.
    const modalStyle = window.getComputedStyle(modal);

    const modalPadding =
      (parseFloat(modalStyle.paddingTop) || 0) +
      (parseFloat(modalStyle.paddingBottom) || 0);

    const availableHeight = modal.clientHeight - modalPadding;

    const calculatedHeight = Math.min(
      totalContentHeight,
      availableHeight
    );

    setPreviewHeight((previousHeight) =>
      Math.abs(previousHeight - calculatedHeight) > 1
        ? calculatedHeight
        : previousHeight
    );
  }

  // =================================
  // UPDATE DIMENSIONS ON OPEN / RESIZE
  // =================================

  useEffect(() => {
    if (!selectedCertificate) return;

    setPreviewHeight(320);

    let animationFrame;

    const scheduleUpdate = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(updatePreviewHeight);
    };

    scheduleUpdate();

    const observer = new ResizeObserver(scheduleUpdate);

    if (modalRef.current) {
      observer.observe(modalRef.current);
    }

    if (previewWrapperRef.current) {
      observer.observe(previewWrapperRef.current);
    }

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [selectedCertificate]);

  // =================================
  // MODAL KEYBOARD / SCROLL HANDLING
  // =================================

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

  return (
    <>
      {/* =================================
          CERTIFICATIONS SECTION
      ================================= */}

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

      {/* =================================
          CERTIFICATE PREVIEW
      ================================= */}

      {selectedCertificate &&
        createPortal(
          <div
            className="certificate-modal"
            ref={modalRef}
            onClick={() => setSelectedCertificate(null)}
          >
            <div
              className="certificate-preview-wrapper"
              ref={previewWrapperRef}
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
                height={previewHeight}
                enableTilt
                intro
              >
                <div
                  className="certificate-preview-content"
                  ref={previewContentRef}
                >
                  {selectedCertificate.images.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${selectedCertificate.title} certificate, page ${
                        index + 1
                      }`}
                      className="certificate-preview-image"
                      onLoad={updatePreviewHeight}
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