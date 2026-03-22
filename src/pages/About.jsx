import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaCode, FaLaptopCode, FaProjectDiagram } from "react-icons/fa";
import "./About.css";

const About = () => {
  const resumeUrl = `${import.meta.env.BASE_URL}ASWANTH%20M%20M.pdf`;
  const aboutImageUrl = `${import.meta.env.BASE_URL}AboutImage.jpeg`;

  return (
    <section className="about-section">
      <Container>

        {/* HEADER */}
        <div className="about-header text-center">
          <h2>About Me</h2>
          <p>Frontend developer focused on useful, modern digital experiences</p>
        </div>

        <Row className="align-items-center">

          {/* IMAGE */}
          <Col lg={5} className="about-left">
            <div className="about-img">
              <img src={aboutImageUrl} alt="Aswanth" />
            </div>
          </Col>

          {/* CONTENT */}
          <Col lg={7} className="about-right">

            <h3>Hi, I'm Aswanth M.M</h3>

            <p>
              I'm an <span>entry-level React developer</span> with hands-on
              experience building responsive interfaces using
              <span> React.js, JavaScript, CSS, and Bootstrap</span>.
            </p>

            <p>
              I enjoy translating ideas into clean UI, structured components,
              and smooth user flows. My recent work includes a
              <span> React e-commerce app</span> and an
              <span> admin dashboard</span> with real-world interactions.
            </p>

            <p>
              I am actively improving my frontend workflow with better design
              systems, reusable code patterns, and project-based learning.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <strong>UI first</strong>
                <span>Clean layouts with consistent spacing and typography</span>
              </div>

              <div className="highlight-item">
                <strong>Problem solving</strong>
                <span>Comfortable building interactive flows and reusable components</span>
              </div>
            </div>

            {/* CARDS */}
            <div className="about-cards">

              <div className="card-box">
                <FaCode />
                <h5>Frontend</h5>
                <p>HTML, CSS, JavaScript, React</p>
              </div>

              <div className="card-box">
                <FaLaptopCode />
                <h5>Tools</h5>
                <p>Redux Toolkit, Router, Git</p>
              </div>

              <div className="card-box">
                <FaProjectDiagram />
                <h5>Projects</h5>
                <p>Portfolio, dashboard, commerce UI</p>
              </div>

            </div>

            {/* BUTTON */}
            <Button
              href={resumeUrl}
              download="ASWANTH-M-M-CV.pdf"
              className="hire-btn"
            >
              Download CV
            </Button>

          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default About;
