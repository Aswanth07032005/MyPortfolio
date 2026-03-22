import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Skills.css";
import { skillsData } from "./skillsData";

const Skills = () => {
  return (
    <section className="skills-section">
      <Container>
        <div className="skills-header text-center">
          <h2>My Skills</h2>
          <p>Technologies I work with</p>
        </div>

        <Row className="g-4">
          {skillsData.map((skill, index) => (
            <Col md={6} lg={4} key={index}>
              <Link to={`/skills/${skill.id}`} className="text-decoration-none skill-card-link">
              <div className="skill-card">
                <skill.icon />
                <h5>{skill.name}</h5>
                <p>{skill.desc}</p>
              </div>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
