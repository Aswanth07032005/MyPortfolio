import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import "./Projects.css";

const Projects = () => {
  const projects = [
    {
      title: "React E-Commerce App",
      desc: "A responsive shopping experience with product browsing, cart flow, and clean component structure.",
      tech: ["React", "Redux Toolkit", "Router", "Bootstrap"],
      label: "Featured Project",
      github: "#",
      live: "https://aswanth07032005.github.io/AswHub-Cart/"
    },
    {
      title: "Admin Dashboard",
      desc: "Dashboard interface for managing content with CRUD-focused screens and route-based navigation.",
      tech: ["React", "CRUD", "Router"],
      label: "UI System",
      github: "#",
      live: "#"
    },
    {
      title: "Farmer Product Website",
      desc: "Academic project centered on product listing flows, user-friendly pages, and straightforward ordering UI.",
      tech: ["React", "UI Design", "Responsive Layout"],
      label: "Academic Project",
      github: "#",
      live: "#"
    }
  ];

  return (
    <section className="projects-section">
      <Container>

        {/* HEADER */}
        <div className="projects-header text-center">
          <h2>My Projects</h2>
          <p>Some of my recent works</p>
        </div>

        <Row className="g-4">

          {projects.map((project, index) => (
            <Col md={6} lg={4} key={index}>
              <div className="project-card">

                {/* IMAGE */}
                <div className="project-visual">
                  <span className="project-label">{project.label}</span>
                  <h4>{project.title}</h4>
                  <p>{project.tech.join(" • ")}</p>
                </div>

                {/* CONTENT */}
                <div className="project-content">
                  <h5>{project.title}</h5>
                  <p>{project.desc}</p>

                  <div className="tech-list">
                    {project.tech.map((item) => (
                      <span className="tech" key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="project-buttons">
                    <Button href={project.github} target="_blank" className="btn-github">
                      <FaGithub /> Code
                    </Button>

                    <Button href={project.live} target="_blank" className="btn-live">
                      <FaExternalLinkAlt /> Live
                    </Button>
                  </div>
                </div>

              </div>
            </Col>
          ))}

        </Row>
      </Container>
    </section>
  );
};

export default Projects;
