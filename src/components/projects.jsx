import { FiGithub, FiExternalLink } from "react-icons/fi";

import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",

      description:
        "A responsive e-commerce web application with product browsing, categories, search, filtering, sorting, shopping cart and a user-friendly checkout experience.",

      technologies: "React.js • JavaScript • HTML • CSS • Bootstrap",

      github: "https://github.com/Harshavarthan007",

      live: "https://github.com/Harshavarthan007",
    },

    {
      title: "Weather Application",

      description:
        "A responsive weather application that fetches real-time weather information using a weather API. Users can search for a city and view temperature, weather conditions and other details.",

      technologies: "React.js • JavaScript • REST API • HTML • CSS",

      github: "https://github.com/Harshavarthan007",

      live: "https://github.com/Harshavarthan007",
    },

    {
      title: "News Application",

      description:
        "A responsive news application that displays the latest news articles using an API. Users can browse news categories and read articles through a clean and responsive interface.",

      technologies: "React.js • JavaScript • REST API • HTML • CSS",

      github: "https://github.com/Harshavarthan007",

      live: "https://github.com/Harshavarthan007",
    },

    {
      title: "ToDo Application",

      description:
        "A simple and responsive task management application that allows users to add, complete and delete daily tasks with an easy-to-use interface.",

      technologies: "React.js • JavaScript • HTML • CSS • LocalStorage",

      github: "https://github.com/Harshavarthan007",

      live: "https://github.com/Harshavarthan007",
    },
  ];

  return (
    <section id="projects" className="section projects">
      <div className="section-title">
        <h2>Projects</h2>
        <span></span>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-top">
              <div className="project-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FiGithub />
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Live Project"
                >
                  <FiExternalLink />
                </a>
              </div>
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">{project.technologies}</div>

            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="project-button"
            >
              View Project
              <FiExternalLink />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
