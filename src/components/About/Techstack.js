import React from "react";
import { Col, Row } from "react-bootstrap";
import { DiNodejs, DiPython, DiGit } from "react-icons/di";
import {
  SiNextdotjs,
  SiPostgresql,
  SiTypescript,
  SiTailwindcss,
  SiNestjs,
  SiMongodb,
} from "react-icons/si";
import { IoLogoHtml5, IoLogoCss3, IoLogoJavascript } from "react-icons/io";
import { FaBootstrap, FaReact } from "react-icons/fa";

const skills = [
  { name: "HTML5", Icon: IoLogoHtml5 },
  { name: "CSS3", Icon: IoLogoCss3 },
  { name: "JavaScript", Icon: IoLogoJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Bootstrap", Icon: FaBootstrap },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "React", Icon: FaReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Node.js", Icon: DiNodejs },
  { name: "NestJS", Icon: SiNestjs },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Python", Icon: DiPython },
  { name: "Git", Icon: DiGit },
];

function Techstack() {
  return (
    <Row
      className="tech-list"
      role="list"
      aria-label="Technical skills"
      style={{ justifyContent: "center", paddingBottom: "50px" }}
    >
      {skills.map(({ name, Icon }) => (
        <Col key={name} xs={4} md={2} className="tech-icons" role="listitem">
          <Icon className="tech-icon" aria-hidden="true" />
          <span className="tech-label">{name}</span>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
