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
    title: "E-Commerce platform",
    description:
      "Complete E-commerce System Have All Features in any Ecommerce System like admin dashboard, shoping cart, online payment, copouns addition, authentication and authorization and many other features.",
    ghLink: "https://github.com/MohamedTarekOsman/e-commerce-front",
    Github_b: "https://github.com/MohamedTarekOsman/E-commerce-back",
    demoLink: "https://e-commerce-front-woad-phi.vercel.app",
  },
  {
    imgPath: emplyeeMnagement,
    title: "Employee Management System",
    description:
      "System for Manageing employees and looking for their progress and give them tasks to complete and check for its compleation and many other features.",
    demoLink: "https://graduation-project-front-end.vercel.app",
  },
  {
    imgPath: zuwad,
    title: "Qurran Teacher",
    description:
      "Game System for learning children Quraan with an instersting way that make a child like in the game and he must complete level to go to next level and so on.",
    demoLink: "https://zuwad.vercel.app",
  },
  {
    imgPath: seff,
    title: "E-Learning Platform",
    description:
      "E-learning Platform has now more than 30k users participated in that have many features like authentication and authentication, profile for each student with courses and progress, cv builder, certificate builder template and many other features.",
    demoLink: "https://sefacademy.com",
  },
  {
    imgPath: portfolio,
    title: "Portfolio",
    description:
      "Impressive portfolio with dark theme built with modern react like liberaries like react-bootstrap, react-icons, react-github-calenders, react-pdf .",
    ghLink: "https://github.com/MohamedTarekOsman/portifolio",
    demoLink: "https://portifolio-amber-nine-22.vercel.app",
  },
  {
    imgPath: movie,
    title: "Movies App",
    description:
      "Movies App that show list of movies with detailfor each movie, pagination and search features.",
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
