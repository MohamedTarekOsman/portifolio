import React from "react";
import { Container } from "react-bootstrap";
import Github from "./Github";
import Techstack from "./Techstack";
import Reveal from "../Reveal";

function About() {
  return (
    <section id="skills">
      <Container fluid className="about-section">
        <Container>
          <Reveal>
            <h2 className="project-heading">
              Professional <strong className="purple">Skillset </strong>
            </h2>
          </Reveal>

          <Techstack />

          <Github />
        </Container>
      </Container>
    </section>
  );
}

export default About;
