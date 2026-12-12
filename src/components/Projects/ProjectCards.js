import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Tilt from "react-parallax-tilt";
import { CgWebsite } from "react-icons/cg";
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

  const card = (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      <Card.Body className="project-card-body">
        <Card.Title>{props.title}</Card.Title>
        <Card.Text className="project-card-text">{props.description}</Card.Text>
        {props.demoLink && (
          <div className="project-card-actions">
            <Button
              variant="primary"
              href={props.demoLink}
              target="_blank"
              rel="noreferrer"
            >
              <CgWebsite aria-hidden="true" /> &nbsp; Demo
            </Button>
          </div>
        )}
      </Card.Body>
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
