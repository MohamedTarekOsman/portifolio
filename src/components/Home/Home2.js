import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.png";
import Reveal from "../Reveal";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

function Home2() {
  return (
    <section id="about">
      <Container fluid className="home-about-section">
        <Container>
          <Row>
            <Col md={8} className="home-about-description">
              <Reveal>
                <h2 style={{ fontSize: "2.6em" }}>
                  LET ME <span className="purple"> INTRODUCE </span> MYSELF
                </h2>
              </Reveal>
              <Reveal delay={80}>
                <p className="home-about-body">
                  I fell in love with programming and I have at least learnt
                  something, I think… 🤷‍♂️
                  <br />
                  <br />I am fluent in classics like
                  <i>
                    <b className="purple"> Javascript and python. </b>
                  </i>
                  <br />
                  <br />
                  My field of Interest's are building new &nbsp;
                  <i>
                    <b className="purple">Web Technologies and Products </b>
                  </i>
                  <br />
                  <br />
                  Whenever possible, I also apply my passion for developing
                  products with <b className="purple">Node.js</b> and
                  <i>
                    <b className="purple">
                      {" "}
                      Modern Javascript Library and Frameworks
                    </b>
                  </i>
                  &nbsp; like
                  <i>
                    <b className="purple"> React.js and Next.js</b>
                  </i>
                </p>
              </Reveal>
            </Col>
            <Col md={4} className="myAvtar">
              <Reveal delay={120}>
                <div className="avatar-frame">
                  <img
                    src={myImg}
                    className="avatar-img"
                    alt="Illustrated portrait of Mohamed Tarek"
                  />
                </div>
              </Reveal>
            </Col>
          </Row>
          <Row>
            <Col md={12} className="home-about-social">
              <Reveal>
                <h2>FIND ME ON</h2>
                <p>
                  Feel free to <span className="purple">connect </span>with me
                </p>
              </Reveal>
              <Reveal delay={80}>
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
              </Reveal>
            </Col>
          </Row>
        </Container>
      </Container>
    </section>
  );
}
export default Home2;
