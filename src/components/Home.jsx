import { FiGithub, FiLinkedin, FiDownload, FiBriefcase } from "react-icons/fi";

import "./Home.css";

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-container">
        {/* Home Content */}
        <div className="home-content">
          <p className="home-greeting">Welcome to my portfolio</p>

          <h1>
            Hi, I'm <span>Harshavarthan A</span>
          </h1>

          <h2>Frontend Developer</h2>

          <p className="home-description">
            I build responsive, modern and user-friendly web applications using
            React.js, JavaScript, HTML and CSS.
          </p>

          {/* Home Buttons */}
          <div className="home-buttons">
            {/* Hire Me */}
            <a href="#contact" className="home-primary-btn">
              Hire Me
              <FiBriefcase />
            </a>

            {/* Download CV */}
            <a
              href="/Harshavarthan_A_Frontend%20Developer_Resume.pdf"
              className="home-secondary-btn"
              download
            >
              Download CV
              <FiDownload />
            </a>
          </div>

          {/* Social Links */}
          <div className="home-social">
            <a
              href="https://github.com/Harshavarthan007"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            <a
              href="https://linkedin.com/in/harsha-varthan-12857224a"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
          </div>
        </div>

        {/* Profile Photo */}
        <div className="home-image">
          <div className="home-image-circle">
            <img src="/Harsha7.jpg" alt="Harshavarthan" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
