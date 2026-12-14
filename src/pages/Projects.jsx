
import React, { useRef } from 'react';

const projects = [
  {
    title: 'DRERES',
    image: '/images/dreres.png',
    description: 'A disaster risk emergency response and evacuation management system.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'Leaflet', 'API'],
    link: 'https://lexygroup.ambatt-trading.com/'
  },
  {
    title: 'Library Management System',
    image: '/images/library.png',
    description: 'A school-based library management system to organize books and borrowing.',
    technologies: ['HTML', 'CSS', 'PHP', 'MySQL'],
    link: ''
  },
  {
    title: 'Billing Management System',
    image: '/images/billing.png',
    description: 'An academic project focused on managing billing records and transactions.',
    technologies: ['HTML', 'CSS', 'PHP', 'MySQL'],
    link: ''
  },
  {
    title: 'Personal Portfolio',
    image: '/images/portfolio.png',
    description: 'A personal website showcasing my background, skills, and development projects.',
    technologies: ['React', 'JavaScript', 'CSS'],
    link: ''
  }
];

function Projects() {
  const sliderRef = useRef(null);

  const slide = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * 340,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="content-section">
      <div className="projects-heading">
        <div>
          <h2>My Projects</h2>
          <p>Some of my academic projects and development experiments.</p>
        </div>

        <div className="slider-controls">
          <button onClick={() => slide(-1)} aria-label="Previous projects">
            &#8592;
          </button>
          <button onClick={() => slide(1)} aria-label="Next projects">
            &#8594;
          </button>
        </div>
      </div>

      <div className="project-slider" ref={sliderRef}>
        {projects.map((project, index) => (
          <article className="project-card" key={index}>
            <img
              className="project-image"
              src={project.image}
              alt={`${project.title} preview`}
            />

            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  Visit Website ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
