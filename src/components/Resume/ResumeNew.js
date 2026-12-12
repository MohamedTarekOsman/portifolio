import React, { useState, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import pdf from "../../Assets/Mohamed-Tarek-Osman-CV.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import { AnimatedSection, AnimItem } from "../SectionAnim";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scale = width > 786 ? 1.6 : 0.55;

  return (
    <AnimatedSection id="resume">
      <Container fluid className="resume-section" style={{ overflowX: "hidden" }}>
        <AnimItem className="anim-head" index={0}>
          <h2 className="project-heading">
            My <strong className="purple">Resume</strong>
          </h2>
        </AnimItem>

        <AnimItem index={1}>
          <Row className="justify-content-center" style={{ position: "relative" }}>
            <Button
              variant="primary"
              href={pdf}
              target="_blank"
              rel="noreferrer"
              style={{ maxWidth: "250px" }}
            >
              <AiOutlineDownload aria-hidden="true" />
              &nbsp;Download CV
            </Button>
          </Row>
        </AnimItem>

        <AnimItem index={2}>
          <Row className="resume d-flex justify-content-center mt-3">
            <Document
              file={pdf}
              className="d-flex flex-column align-items-center"
              style={{ overflowX: "hidden" }}
            >
              <Page pageNumber={1} scale={scale} />
              <br />
              <Page pageNumber={2} scale={scale} />
            </Document>
          </Row>
        </AnimItem>
      </Container>
    </AnimatedSection>
  );
}

export default ResumeNew;
