import React from "react";
import { Container, Button } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import "./Skills.css";
import { skillsData } from "./skillsData";

const SkillsDetails = () => {
  const { skillId } = useParams();
  const skill = skillsData.find((item) => item.id === skillId);

  if (!skill) {
    return (
      <section className="skills-section">
        <Container className="text-center">
          <div className="skills-header">
            <h2>Skill Not Found</h2>
            <p>The requested skill details are not available.</p>
          </div>
          <Button as={Link} to="/skills" className="hire-btn">
            Back to Skills
          </Button>
        </Container>
      </section>
    );
  }

  return (
    <section className="skills-section">
      <Container>
        <div className="skills-header text-center">
          <div className="skill-card skill-detail-card mx-auto">
            <skill.icon />
            <h2>{skill.name}</h2>
            <p>{skill.desc}</p>

            <div className="skill-detail-content text-start">
              <div className="skill-detail-block">
                <h5>Overview</h5>
                <p>{skill.overview}</p>
              </div>

              <div className="skill-detail-block">
                <h5>What I Use It For</h5>
                {skill.strengths.map((point) => (
                  <p key={point}>{point}</p>
                ))}
              </div>

              <div className="skill-detail-grid">
                <div className="skill-detail-block">
                  <h5>Tools</h5>
                  {skill.tools.map((tool) => (
                    <span key={tool} className="skill-chip">{tool}</span>
                  ))}
                </div>

                <div className="skill-detail-block">
                  <h5>Used In</h5>
                  {skill.projects.map((project) => (
                    <span key={project} className="skill-chip">{project}</span>
                  ))}
                </div>
              </div>
            </div>

            <Button as={Link} to="/skills" className="hire-btn mt-3">
              Back to Skills
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SkillsDetails;
