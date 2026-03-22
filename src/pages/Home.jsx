import { Link } from "react-router-dom";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import "./Home.css";

const Home = () => {
  const resumeUrl = `${import.meta.env.BASE_URL}ASWANTH%20M%20M.pdf`;
  const profileImageUrl = `${import.meta.env.BASE_URL}image.png`;

  return (
    <section className="home">
      <div className="home-container">
        <div className="home-left">
          <span className="hero-badge">Available for frontend roles</span>
          <h3 className="intro">Hi, I'm</h3>
          <h1 className="name">Aswanth</h1>

          <h2 className="role">
            React Developer focused on clean, modern user interfaces
          </h2>

          <p className="desc">
            I build responsive React applications with strong attention to UI
            quality, performance, and maintainable frontend architecture. My
            goal is to turn ideas into polished digital experiences that feel
            simple and professional.
          </p>

          <div className="buttons">
            <Link to="/work" className="btn primary">
              View Projects
              <FaArrowRight aria-hidden="true" />
            </Link>

            <a
              href={resumeUrl}
              className="btn outline"
              download="ASWANTH-M-M-CV.pdf"
            >
              <FaDownload aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <strong>6+</strong>
              <span>Core frontend skills</span>
            </div>

            <div className="stat-card">
              <strong>3</strong>
              <span>Portfolio projects</span>
            </div>

            <div className="stat-card">
              <strong>100%</strong>
              <span>Responsive-first mindset</span>
            </div>
          </div>
        </div>

        <div className="home-right">
          <div className="image-wrapper">
            <img
              src={profileImageUrl}
              alt="Aswanth"
              className="profile-img"
            />
          </div>

          <div className="hero-card">
            <span className="hero-card-label">Special focus</span>
            <p>React UI development, reusable components, and clean user flows.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
