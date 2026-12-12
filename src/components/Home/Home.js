import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Home2 from "./Home2";
import Type from "./Type";
import Tilt from "react-parallax-tilt";
import { useReducedMotion } from "../Reveal";
import { AnimatedSection, AnimItem } from "../SectionAnim";

function Home() {
  const reduceMotion = useReducedMotion();

  const illustration = (
    <img
      src={homeLogo}
      alt="Illustration of a developer working at a desk"
      className="img-fluid hero-illustration"
      style={{ maxHeight: "450px" }}
    />
  );

  return (
    <section id="home">
      <Container fluid className="home-section">
        <Container className="home-content">
          <AnimatedSection className="home-hero">
            <Row>
              <Col md={7} className="home-header">
                <AnimItem index={0}>
                  <p style={{ paddingBottom: 15 }} className="heading">
                    Hi There!{" "}
                    <span className="wave" role="img" aria-label="waving hand">
                      👋🏻
                    </span>
                  </p>
                </AnimItem>

                <AnimItem index={1}>
                  <h1 className="heading-name">
                    I'M
                    <strong className="main-name"> Mohamed Tarek</strong>
                  </h1>
                </AnimItem>

                <AnimItem index={2}>
                  <div style={{ padding: 50, textAlign: "left" }}>
                    <Type />
                  </div>
                </AnimItem>
              </Col>

              <Col md={5} style={{ paddingBottom: 20 }}>
                <AnimItem index={3}>
                  {reduceMotion ? (
                    <div className="hero-illustration-wrap">{illustration}</div>
                  ) : (
                    <Tilt
                      className="hero-illustration-wrap"
                      tiltMaxAngleX={5}
                      tiltMaxAngleY={6}
                      glareEnable={false}
                      scale={1.02}
                      transitionSpeed={900}
                    >
                      {illustration}
                    </Tilt>
                  )}
                </AnimItem>
              </Col>
            </Row>
          </AnimatedSection>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
