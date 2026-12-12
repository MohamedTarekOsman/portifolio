import React from "react";
import { Container } from "react-bootstrap";
import Github from "./Github";
import Techstack from "./Techstack";
import { AnimatedSection, AnimItem } from "../SectionAnim";

function About() {
  return (
    <AnimatedSection id="skills">
      <Container fluid className="about-section">
        <Container>
          <AnimItem className="anim-head" index={0}>
            <h2 className="project-heading">
              Professional <strong className="purple">Skillset </strong>
            </h2>
          </AnimItem>

          <Techstack />

          <AnimItem index={1}>
            <Github />
          </AnimItem>
        </Container>
      </Container>
    </AnimatedSection>
  );
}

export default About;
