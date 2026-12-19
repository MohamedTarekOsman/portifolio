import React from "react";
import { Container } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Reveal from "../Reveal";
import { AnimatedSection, AnimItem } from "../SectionAnim";
import ecommerce from "../../Assets/Projects/e-commerce-dark.png";
import emplyeeMnagement from "../../Assets/Projects/emplyeeManagement-dark.png";
import portfolio from "../../Assets/Projects/portfolio.png";
import seff from "../../Assets/Projects/seff.png";
import derprinter from "../../Assets/Projects/derprinter.png";
import zuwad from "../../Assets/Projects/zuwad.png";

// Files live in public/videos, so they are served as-is and keep the path
// working whether the site is on Vercel or run locally.
const video = (name) => `${process.env.PUBLIC_URL}/videos/${name}`;

// Cards show a Demo button, and a Demo video button where a recording exists.
// A project with no working demo gets no button.
const projects = [
  {
    imgPath: derprinter,
    title: "DerPrinter",
    description:
      "A German online print shop for flyers, folded flyers, business cards and stickers, with live pricing by size and quantity, a print-data check on uploaded artwork, cart and checkout. Part of my work at Soft Forte; React, Express and MongoDB.",
    demoLink: "https://der.dev.soft-forte.com/",
    videoLink: video("derprinter-demo.mp4"),
  },
  {
    imgPath: ecommerce,
    title: "E-Commerce Platform",
    description:
      "A full storefront: registration, cart, wish list, product reviews, coupons and saved addresses, plus admin CRUD for products, categories and brands. Takes cash on delivery and card payment, with order management for both. React, Express and MongoDB.",
    demoLink: "https://e-commerce-front-woad-phi.vercel.app",
    videoLink: video("ecommerce-demo.mp4"),
  },
  {
    imgPath: emplyeeMnagement,
    title: "Employee Management System",
    description:
      "A MERN app that manages tasks and workflow between managers and employees, with role-based permissions, an attendance log, expenses tracked per task and in-app messaging. Built as my graduation project.",
    demoLink: "https://graduation-project-front-end.vercel.app/login",
    videoLink: video("employee-management-demo.mp4"),
  },
  {
    imgPath: zuwad,
    title: "Quran Teacher",
    description:
      "A multi-level Quran learning game for children, split into sections, levels and four stages per level, with audio playback, word-arrangement puzzles and voice recording they can review and download. React, Node.js and MongoDB.",
    demoLink: "https://zuwad.vercel.app",
    videoLink: video("zuwad-demo.mp4"),
  },
  {
    imgPath: seff,
    title: "E-Learning Platform",
    description:
      "Features for the SEFF Academy platform, now used by more than 30,000 people: JWT authentication and authorization, password reset, certification management, a CV builder, an articles section, and CRUD for users, jobs, articles and quizzes. React, Express and MongoDB.",
  },
  {
    imgPath: portfolio,
    title: "Portfolio",
    description:
      "This site: one page with scroll animation, a dark theme, a live CV viewer and a contact form, built with React, React-Bootstrap and react-pdf.",
    demoLink: "https://portifolio-amber-nine-22.vercel.app",
    videoLink: video("portfolio-demo.mp4"),
  },
];

function Projects() {
  return (
    <AnimatedSection id="projects">
      <Container fluid className="project-section">
        <Container>
          <AnimItem className="anim-head" index={0}>
            <h2 className="project-heading">
              My Recent <strong className="purple">Works </strong>
            </h2>
          </AnimItem>
          <AnimItem index={1}>
            <p style={{ color: "white" }}>
              Here are a few projects I've worked on recently.
            </p>
          </AnimItem>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <Reveal
                key={project.title}
                className="project-cell"
                delay={(index % 3) * 90}
              >
                <ProjectCard {...project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Container>
    </AnimatedSection>
  );
}

export default Projects;
