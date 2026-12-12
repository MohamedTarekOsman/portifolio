import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Reveal from "../Reveal";
import ecommerce from "../../Assets/Projects/e-commerce.png";
import emplyeeMnagement from "../../Assets/Projects/emplyeeManagement.png";
import portfolio from "../../Assets/Projects/portfolio.png";
import seff from "../../Assets/Projects/seff.png";
import movie from "../../Assets/Projects/Movie.png";
import zuwad from "../../Assets/Projects/zuwad.png";

const projects = [
  {
    imgPath: ecommerce,
    title: "E-Commerce Platform",
    description:
      "A full storefront: registration, cart, wish list, product reviews, coupons and saved addresses, plus admin CRUD for products, categories and brands. Takes cash on delivery and card payment, with order management for both. React, Express and MongoDB.",
    ghLink: "https://github.com/MohamedTarekOsman/e-commerce-front",
    Github_b: "https://github.com/MohamedTarekOsman/E-commerce-back",
    demoLink: "https://e-commerce-front-woad-phi.vercel.app",
  },
  {
    imgPath: emplyeeMnagement,
    title: "Employee Management System",
    description:
      "A MERN app that manages tasks and workflow between managers and employees, with real-time chat and notifications over WebSockets. Built as my graduation project.",
    demoLink: "https://graduation-project-front-end.vercel.app",
  },
  {
    imgPath: zuwad,
    title: "Quran Teacher",
    description:
      "A multi-level Quran learning game for children, split into sections, levels and four stages per level, with audio playback, word-arrangement puzzles and voice recording they can review and download. React, Node.js and MongoDB.",
    demoLink: "https://zuwad.vercel.app",
  },
  {
    imgPath: seff,
    title: "E-Learning Platform",
    description:
      "Features for the SEFF Academy platform, now used by more than 30,000 people: JWT authentication and authorization, password reset, certification management, a CV builder, an articles section, and CRUD for users, jobs, articles and quizzes. React, Express and MongoDB.",
    demoLink: "https://sefacademy.com",
  },
  {
    imgPath: portfolio,
    title: "Portfolio",
    description:
      "This site: one page with scroll animation, a dark theme, a live CV viewer and a contact form, built with React, React-Bootstrap and react-pdf.",
    ghLink: "https://github.com/MohamedTarekOsman/portifolio",
    demoLink: "https://portifolio-amber-nine-22.vercel.app",
  },
  {
    imgPath: movie,
    title: "Movies App",
    description:
      "A movie browser with a detail page for each film, plus search and pagination.",
    ghLink: "https://github.com/MohamedTarekOsman/Movie_app",
    demoLink: "https://mohamedtarekosman.github.io/Movie_app",
  },
];

function Projects() {
  return (
    <section id="projects">
      <Container fluid className="project-section">
        <Container>
          <Reveal>
            <h2 className="project-heading">
              My Recent <strong className="purple">Works </strong>
            </h2>
            <p style={{ color: "white" }}>
              Here are a few projects I've worked on recently.
            </p>
          </Reveal>

          <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
            {projects.map((project, index) => (
              <Col key={project.title} md={4} className="project-card">
                <Reveal
                  delay={(index % 3) * 70}
                  style={{ height: "100%" }}
                >
                  <ProjectCard isBlog={false} {...project} />
                </Reveal>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>
    </section>
  );
}

export default Projects;
