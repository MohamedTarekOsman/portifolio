import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Home2 from "./Home2";
import Type from "./Type";
import Tilt from "react-parallax-tilt";
import Reveal, { useReducedMotion } from "../Reveal";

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
          <Row>
            <Col md={7} className="home-header">
              <Reveal>
                <p style={{ paddingBottom: 15 }} className="heading">
                  Hi There!{" "}
                  <span className="wave" role="img" aria-label="waving hand">
                    👋🏻
                  </span>
                </p>
              </Reveal>

              <Reveal delay={70}>
                <h1 className="heading-name">
                  I'M
                  <strong className="main-name"> Mohamed Tarek</strong>
                </h1>
              </Reveal>

              <Reveal delay={140}>
                <div style={{ padding: 50, textAlign: "left" }}>
                  <Type />
                </div>
              </Reveal>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }}>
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
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
