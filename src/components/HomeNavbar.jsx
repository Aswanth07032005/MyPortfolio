import { useEffect, useState } from 'react';
import { Container, Nav, Navbar as BootstrapNavbar, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import {
  FaHome,
  FaUser,
  FaCode,
  FaBriefcase,
  FaEnvelope,
  FaArrowRight,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import './HomeNavbar.css';

const HomeNavbar = () => {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", expanded);

    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [expanded]);

  const navLinks = [
    { path: "/", name: "Home", icon: <FaHome /> },
    { path: "/about", name: "About", icon: <FaUser /> },
    { path: "/skills", name: "Skills", icon: <FaCode /> },
    { path: "/work", name: "Projects", icon: <FaBriefcase /> },
    { path: "/contact", name: "Contact", icon: <FaEnvelope /> }
  ];

  const isActive = (path) => location.pathname === path;
  const closeNavbar = () => setExpanded(false);

  return (
    <>
      <BootstrapNavbar
        expand="lg"
        expanded={expanded}
        className={`custom-navbar ${scrolled ? "scrolled" : ""}`}
        fixed="top"
      >
        <Container>
        <BootstrapNavbar.Brand as={Link} to="/" onClick={closeNavbar} className="brand-logo">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-text">A</span>
          </span>
          <span className="brand-copy">
            <span className="brand-name">Aswanth</span>
            <span className="brand-tag">Frontend Developer</span>
          </span>
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle
          onClick={() => setExpanded(!expanded)}
          className="custom-toggler"
        >
          {expanded ? <FaTimes /> : <FaBars />}
        </BootstrapNavbar.Toggle>

        <BootstrapNavbar.Collapse>
          <Nav className="ms-auto nav-links">
            {navLinks.map((link) => (
              <Nav.Link
                key={link.path}
                as={Link}
                to={link.path}
                onClick={closeNavbar}
                className={isActive(link.path) ? "active" : ""}
              >
                {link.icon}
                <span>{link.name}</span>
              </Nav.Link>
            ))}

            <Button
              as={Link}
              to="/contact"
              onClick={closeNavbar}
              className="hire-btn"
            >
              <span>Hire Me</span>
              <FaArrowRight aria-hidden="true" />
            </Button>
          </Nav>
        </BootstrapNavbar.Collapse>
        </Container>
      </BootstrapNavbar>

      {expanded && <button className="nav-overlay" onClick={closeNavbar} aria-label="Close menu" />}
    </>
  );
};

export default HomeNavbar;
