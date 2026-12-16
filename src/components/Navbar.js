import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import logo from "../Assets/logo.svg";
import Button from "react-bootstrap/Button";
import { CgGitFork } from "react-icons/cg";
import {
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
} from "react-icons/ai";
import { FaTools, FaBriefcase } from "react-icons/fa";
import { CgFileDocument } from "react-icons/cg";

const NAV_ITEMS = [
  { id: "home", label: "Home", Icon: AiOutlineHome },
  { id: "skills", label: "Skills", Icon: FaTools },
  { id: "experience", label: "Experience", Icon: FaBriefcase },
  { id: "projects", label: "Projects", Icon: AiOutlineFundProjectionScreen },
  { id: "resume", label: "Resume", Icon: CgFileDocument },
];

// Where the top of a section counts as "reached": just under the fixed navbar.
const ACTIVE_OFFSET = 120;

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      updateNavbar(window.scrollY >= 20);

      let current = "home";
      [...NAV_ITEMS.map(({ id }) => id), "contact"].forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= ACTIVE_OFFSET) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="lg"
      className={navColour ? "sticky" : "navbar"}
    >
      <Container>
        <Navbar.Brand className="d-flex">
          <a href="#home" aria-label="Mohamed Tarek Osman - back to top">
            <img src={logo} className="logo" alt="" width="72" height="64" />
          </a>
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          aria-label="Toggle navigation"
          onClick={() => {
            updateExpanded(expand ? false : "expanded");
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            {NAV_ITEMS.map(({ id, label, Icon }) => (
              <Nav.Item key={id}>
                <Nav.Link
                  href={`#${id}`}
                  className={activeSection === id ? "active" : undefined}
                  aria-current={activeSection === id ? "true" : undefined}
                  onClick={() => updateExpanded(false)}
                >
                  <Icon aria-hidden="true" style={{ marginBottom: "2px" }} />{" "}
                  {label}
                </Nav.Link>
              </Nav.Item>
            ))}

            <div className="fork-btn mx-2">
              <Button
                as="a"
                href="#contact"
                className={
                  activeSection === "contact"
                    ? "fork-btn-inner py-2 active"
                    : "fork-btn-inner py-2"
                }
                onClick={() => updateExpanded(false)}
              >
                <CgGitFork aria-hidden="true" style={{ fontSize: "1.2em" }} />
                Contact
              </Button>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
