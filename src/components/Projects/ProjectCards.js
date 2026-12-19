import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Tilt from "react-parallax-tilt";
import { CgWebsite } from "react-icons/cg";
import { FaPlay } from "react-icons/fa";
import { useReducedMotion } from "../Reveal";

const NARROW_QUERY = "(max-width: 767px)";

// On phones the cards sit in a horizontal swipe row, so the pointer tilt is
// off: it would fight the swipe instead of helping.
function useNarrowScreen() {
  const [narrow, setNarrow] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(NARROW_QUERY).matches
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const query = window.matchMedia(NARROW_QUERY);
    const onChange = (event) => setNarrow(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return narrow;
}

function ProjectCards(props) {
  const reduceMotion = useReducedMotion();
  const narrow = useNarrowScreen();
  const [videoOpen, setVideoOpen] = useState(false);

  const closeVideo = () => setVideoOpen(false);

  const card = (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      <Card.Body className="project-card-body">
        <Card.Title>{props.title}</Card.Title>
        <Card.Text className="project-card-text">{props.description}</Card.Text>
        {(props.demoLink || props.videoLink) && (
          <div className="project-card-actions">
            {props.demoLink && (
              <Button
                variant="primary"
                href={props.demoLink}
                target="_blank"
                rel="noreferrer"
              >
                <CgWebsite aria-hidden="true" /> &nbsp; Demo
              </Button>
            )}
            {props.videoLink && (
              <Button
                variant="primary"
                className="project-video-btn"
                onClick={() => setVideoOpen(true)}
                aria-label={`Play the ${props.title} demo video`}
              >
                <FaPlay aria-hidden="true" /> &nbsp; Demo video
              </Button>
            )}
          </div>
        )}
      </Card.Body>

      {/* The player opens over the page, not in a new tab. It is portalled to
          the body because the card can sit inside the tilt wrapper, whose
          transform would otherwise trap a fixed-position dialog. */}
      {videoOpen &&
        createPortal(
          <Modal
            show
            centered
            size="xl"
            onHide={closeVideo}
            className="project-video-modal"
            aria-label={`${props.title} demo video`}
          >
            <Modal.Header closeButton closeVariant="white">
              <Modal.Title as="h5">{props.title} - demo video</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <video
                className="project-video"
                src={props.videoLink}
                controls
                autoPlay
                playsInline
                preload="metadata"
              >
                Your browser does not support the video tag.
              </video>
            </Modal.Body>
          </Modal>,
          document.body
        )}
    </Card>
  );

  if (reduceMotion || narrow) return card;

  return (
    <Tilt
      className="project-tilt"
      tiltMaxAngleX={4}
      tiltMaxAngleY={5}
      glareEnable={false}
      scale={1.015}
      transitionSpeed={900}
      gyroscope={false}
    >
      {card}
    </Tilt>
  );
}

export default ProjectCards;
