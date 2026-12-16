import React, { useState, useEffect, useRef } from "react";
import { Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import pdf from "../../Assets/Mohamed-Tarek-Osman-CV.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import { AnimatedSection, AnimItem } from "../SectionAnim";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

// A4 is 595pt wide at scale 1. The pages are sized from the column they sit in,
// so a tablet gets a readable page instead of the old fixed 0.55 scale, and a
// phone still gets a page that fits without sideways scrolling.
const A4_WIDTH = 595;
const A4_HEIGHT = 842;
const MAX_SCALE = 1.6;
const MIN_SCALE = 0.45;

function scaleFor(containerWidth) {
  if (!containerWidth) return 0.55;
  const raw = (containerWidth - 24) / A4_WIDTH;
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, raw));
}

function ResumeNew() {
  const pagesRef = useRef(null);
  const [scale, setScale] = useState(0.55);
  const [pdfState, setPdfState] = useState("loading");

  useEffect(() => {
    const measure = () => {
      const element = pagesRef.current;
      const width = element
        ? element.clientWidth
        : document.documentElement.clientWidth;
      setScale(scaleFor(width));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const pageWidth = Math.round(A4_WIDTH * scale);
  const pageHeight = Math.round(A4_HEIGHT * scale);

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
            <div className="resume-pages" ref={pagesRef}>
              {pdfState === "loading" && (
                <div className="resume-skeleton" aria-hidden="true">
                  <span
                    className="resume-skeleton-page"
                    style={{ width: pageWidth, height: pageHeight }}
                  />
                  <span
                    className="resume-skeleton-page"
                    style={{ width: pageWidth, height: pageHeight }}
                  />
                </div>
              )}
              <Document
                file={pdf}
                className="d-flex flex-column align-items-center"
                style={{ overflowX: "hidden", display: pdfState === "loading" ? "none" : undefined }}
                loading={null}
                onLoadSuccess={() => setPdfState("ready")}
                onLoadError={() => setPdfState("error")}
                error={
                  <p className="resume-error">
                    The CV preview could not load here. Use the Download CV
                    button above.
                  </p>
                }
              >
                <Page pageNumber={1} scale={scale} />
                <br />
                <Page pageNumber={2} scale={scale} />
              </Document>
            </div>
          </Row>
        </AnimItem>
      </Container>
    </AnimatedSection>
  );
}

export default ResumeNew;
