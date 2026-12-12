import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.png";
import { AnimatedSection, AnimItem } from "../SectionAnim";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

function Home2() {
  return (
    <AnimatedSection id="about">
      <Container fluid className="home-about-section">
        <Container>
          <Row>
            <Col md={8} className="home-about-description">
              <AnimItem className="anim-head" index={0}>
                <h2 style={{ fontSize: "2.6em" }}>
                  LET ME <span className="purple"> INTRODUCE </span> MYSELF
                </h2>
              </AnimItem>
              <AnimItem index={1}>
                <p className="home-about-body">
                  I'm a full-stack developer in Cairo, working mostly with the{" "}
                  <b className="purple">MERN stack</b>: React and Next.js on the
                  front end, Node.js, Express and NestJS on the back end,
                  MongoDB and PostgreSQL for data.
                  <br />
                  <br />
                  Right now I build and maintain{" "}
                  <b className="purple">DerPrinter</b> at Soft Forte, an online
                  printing platform with Google authentication, Braintree
                  payments and an admin dashboard for orders and staff. Before
                  that I worked on image-recognition features for an OMR exam
                  platform, an e-learning product now used by more than 30,000
                  people, and I taught JavaScript and Python to new developers.
                  <br />
                  <br />
                  I care about{" "}
                  <b className="purple">clean architecture</b> and code the next
                  person can pick up. I'm also finishing a master's in computer
                  science at Menoufia University.
                </p>
              </AnimItem>
            </Col>
            <Col md={4} className="myAvtar">
              <AnimItem index={2}>
                <div className="avatar-frame">
                  <img
                    src={myImg}
                    className="avatar-img"
                    alt="Illustrated portrait of Mohamed Tarek"
                  />
                </div>
              </AnimItem>
            </Col>
          </Row>
          <Row>
            <Col md={12} className="home-about-social">
              <AnimItem className="anim-head" index={3}>
                <h2>FIND ME ON</h2>
                <p>
                  Feel free to <span className="purple">connect </span>with me
                </p>
              </AnimItem>
              <AnimItem index={4}>
                <ul className="home-about-social-links">
                  <li className="social-icons">
                    <a
                      href="https://github.com/MohamedTarekOsman"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour  home-social-icons"
                      aria-label="GitHub profile"
                    >
                      <AiFillGithub aria-hidden="true" />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://t.me/Mohamed_Tarek_Osman"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour  home-social-icons"
                      aria-label="Telegram"
                    >
                      <FaTelegramPlane aria-hidden="true" />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://www.linkedin.com/in/mohamed-tarek-906432204"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour  home-social-icons"
                      aria-label="LinkedIn profile"
                    >
                      <FaLinkedinIn aria-hidden="true" />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://wa.me/+201148988342"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour home-social-icons"
                      aria-label="WhatsApp"
                    >
                      <FaWhatsapp aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </AnimItem>
            </Col>
          </Row>
        </Container>
      </Container>
    </AnimatedSection>
  );
}
export default Home2;
