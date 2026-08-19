import { FiGithub, FiLinkedin, FiArrowUp } from "react-icons/fi";

import "./Footer.css";

function Footer() {
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <h3>
            Harshavarthan<span>.</span>
          </h3>

          <p>Frontend Developer</p>
        </div>

        <div className="footer-social">
          <a
            href="https://github.com/Harshavarthan007"
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub />
          </a>

          <a
            href="https://linkedin.com/in/harsha-varthan-12857224a"
            target="_blank"
            rel="noreferrer"
          >
            <FiLinkedin />
          </a>

          <button onClick={goToTop} aria-label="Back to top">
            <FiArrowUp />
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Harshavarthan A. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
