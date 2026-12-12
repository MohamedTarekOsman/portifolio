import React from "react";
import { Container } from "react-bootstrap";
import Reveal from "../Reveal";
import { AnimatedSection, AnimItem } from "../SectionAnim";

const experience = [
  {
    role: "Full-Stack Developer",
    company: "Soft Forte",
    type: "Part-time, Remote",
    period: "May 2024 - Present",
    place: "Cairo, Egypt",
    text: "Build and maintain large-scale MERN applications, including DerPrinter, an online printing platform, taking features from development through deployment and maintenance.",
    stack: ["React", "Express", "MongoDB", "Tailwind CSS", "Docker"],
  },
  {
    role: "Full-Stack Developer",
    company: "OMR",
    type: "",
    period: "Apr 2024 - Apr 2025",
    place: "Saudi Arabia",
    text: "Developed image-recognition features for an OMR e-learning application, automating student exam review.",
    stack: ["Electron", "Express", "TypeORM", "PostgreSQL", "Tailwind CSS"],
  },
  {
    role: "Web Instructor",
    company: "El Farouk",
    type: "",
    period: "Dec 2023 - Jun 2025",
    place: "Banha, Egypt",
    text: "Taught JavaScript and Python to aspiring developers and mentored them through programming fundamentals and their first working projects.",
    stack: ["JavaScript", "Python"],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "SEFF",
    type: "",
    period: "Apr 2023 - Aug 2023",
    place: "Cairo, Egypt",
    text: "Built features for the SEFF Academy e-learning platform, which now has more than 30,000 users.",
    stack: ["React", "Express", "MongoDB", "React-Bootstrap"],
  },
  {
    role: "Front-End Developer Intern",
    company: "NTG",
    type: "",
    period: "May 2022 - Jul 2022",
    place: "Giza, Egypt",
    text: "Built and modified small front-end projects using HTML, CSS, JavaScript and React.",
    stack: ["HTML", "CSS", "JavaScript", "React"],
  },
];

function Experience() {
  return (
    <AnimatedSection id="experience">
      <Container fluid className="experience-section">
        <Container>
          <AnimItem className="anim-head" index={0}>
            <h2 className="project-heading">
              My <strong className="purple">Experience</strong>
            </h2>
          </AnimItem>

          <ol className="timeline">
            {experience.map((job, index) => (
              <li className="timeline-item" key={`${job.company}-${job.period}`}>
                <Reveal as="div" delay={index * 70}>
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-head">
                    <h3 className="timeline-role">{job.role}</h3>
                    <span className="timeline-company">{job.company}</span>
                  </div>
                  <p className="timeline-meta">
                    {job.period}
                    {job.type ? ` · ${job.type}` : ""} · {job.place}
                  </p>
                  <p className="timeline-text">{job.text}</p>
                  <ul className="timeline-stack" aria-label={`Stack at ${job.company}`}>
                    {job.stack.map((tech) => (
                      <li className="stack-chip" key={tech}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Container>
    </AnimatedSection>
  );
}

export default Experience;
