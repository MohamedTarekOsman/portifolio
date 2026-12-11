import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Tilt from "react-parallax-tilt";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { useReducedMotion } from "../Reveal";

function ProjectCards(props) {
  const reduceMotion = useReducedMotion();

  const card = (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      <Card.Body className="project-card-body">
        <Card.Title>{props.title}</Card.Title>
        <Card.Text className="project-card-text">{props.description}</Card.Text>
        <div className="project-card-actions">
          {props.ghLink && (
            <Button variant="primary" href={props.ghLink} target="_blank">
              <BsGithub aria-hidden="true" /> &nbsp; Github
            </Button>
          )}
          {props.Github_b && (
            <Button variant="primary" href={props.Github_b} target="_blank">
              <BsGithub aria-hidden="true" /> &nbsp; Github
            </Button>
          )}
          {!props.isBlog && props.demoLink && (
            <Button variant="primary" href={props.demoLink} target="_blank">
              <CgWebsite aria-hidden="true" /> &nbsp; Demo
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );

  if (reduceMotion) return card;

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
