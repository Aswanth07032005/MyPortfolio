import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>

        <Row className="footer-content">

          {/* LEFT */}
          <Col md={4} className="footer-left">
            <h4>Aswanth<span>.</span></h4>
            <p>
              React developer building clean, responsive interfaces with a strong
              focus on usability, modern design, and maintainable code.
            </p>
          </Col>

          {/* CENTER */}
          <Col md={4} className="footer-center">
            <h5>Quick Links</h5>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/skills">Skills</Link></li>
              <li><Link to="/work">Projects</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </Col>

          {/* RIGHT */}
          <Col md={4} className="footer-right">
            <h5>Connect</h5>

            <div className="social-icons">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>

              <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                <FaLinkedin />
              </a>

              <a href="mailto:aswanthmm60@gmail.com">
                <FaEnvelope />
              </a>
            </div>

          </Col>

        </Row>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <span className="footer-copy">
            Copyright {new Date().getFullYear()} AswHub<span className="sm-footer">.Built with React and a focus on clean frontend craftsmanship.</span>
          </span>
          <p>
            © {new Date().getFullYear()} Aswanth. Made with  using React
          </p>
        </div>

      </Container>
    </footer>
  );
};

export default Footer;
