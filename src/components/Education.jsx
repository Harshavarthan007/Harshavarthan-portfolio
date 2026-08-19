import { FiBookOpen, FiAward } from "react-icons/fi";

import "./Education.css";

function Education() {
  return (
    <section id="education" className="education">
      <div className="education-container">
        {/* Heading */}

        <div className="education-heading">
          <p className="education-small-title">My Academic Journey</p>

          <h2>
            Education <span>Background</span>
          </h2>

          <div className="education-line"></div>
        </div>

        {/* Education Timeline */}

        <div className="education-timeline">
          {/* B.E. */}

          <div className="education-item">
            <div className="education-icon">
              <FiAward />
            </div>

            <div className="education-card">
              <span className="education-year">2021 - 2025</span>

              <h3>B.E. Mechanical Engineering</h3>

              <h4>Velalar College of Engineering and Technology</h4>

              <p>CGPA: 8.6</p>
            </div>
          </div>

          {/* 12th */}

          <div className="education-item">
            <div className="education-icon">
              <FiBookOpen />
            </div>

            <div className="education-card">
              <span className="education-year">Higher Secondary</span>

              <h3>12th Standard</h3>

              <h4>Plato's Academy Higher Secondary School</h4>

              <p>Percentage: 86%</p>
            </div>
          </div>

          {/* 10th */}

          <div className="education-item">
            <div className="education-icon">
              <FiBookOpen />
            </div>

            <div className="education-card">
              <span className="education-year">Secondary School</span>

              <h3>10th Standard</h3>

              <h4>Sri Kamatchiamman Matriculation School</h4>

              <p>Percentage: 78%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
