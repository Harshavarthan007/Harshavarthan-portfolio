import { FiArrowRight, FiCode, FiBookOpen, FiLayers } from "react-icons/fi";

import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        {/* Section Heading */}
        <div className="about-heading">
          <p className="about-small-title">Get To Know Me</p>

          <h2>
            About <span>Me</span>
          </h2>

          <div className="about-line"></div>
        </div>

        {/* Main Content */}
        <div className="about-main">
          <div className="about-content">
            <h3>Passionate Frontend Developer</h3>

            <p>
              I'm <strong>Harshavarthan A</strong>, a passionate frontend
              developer and a fresher who enjoys transforming ideas into clean,
              responsive and user-friendly web applications.
            </p>

            <p>
              I have completed my{" "}
              <strong>B.E. in Mechanical Engineering</strong> and developed a
              strong interest in software development. I have built practical
              projects using React.js, JavaScript, HTML and CSS.
            </p>

            <p>
              I am currently looking for an opportunity to begin my career as a
              frontend developer where I can contribute to real-world projects,
              improve my technical skills and grow as a software developer.
            </p>

            <a href="#projects" className="about-project-btn">
              View My Projects
              <FiArrowRight />
            </a>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="about-highlights">
          {/* Card 1 */}
          <div className="about-card">
            <div className="about-card-icon">
              <FiCode />
            </div>

            <div>
              <h4>Frontend Development</h4>

              <p>React.js, JavaScript, HTML, CSS and responsive web design.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="about-card">
            <div className="about-card-icon">
              <FiBookOpen />
            </div>

            <div>
              <h4>Engineering Graduate</h4>

              <p>
                B.E. Mechanical Engineering graduate with a passion for
                technology.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="about-card">
            <div className="about-card-icon">
              <FiLayers />
            </div>

            <div>
              <h4>Project Experience</h4>

              <p>
                Built responsive web applications using modern frontend
                technologies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
