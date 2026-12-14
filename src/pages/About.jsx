
import React, { useState } from 'react';


function About({ data }) {
  const [activeCard, setActiveCard] = useState('');

  const interests = [
    {
      title: 'Web Development',
      icon: '💻',
      description: 'I enjoy creating websites and learning how front-end and back-end technologies work together.'
    },
    {
      title: 'System Design',
      icon: '⚙️',
      description: 'I like planning and building systems that solve real-world problems.'
    },
    {
      title: 'Learning New Things',
      icon: '📚',
      description: 'I enjoy exploring new tools, technologies, and ideas that help me grow as an IT student.'
    },
    {
      title: 'Creative Projects',
      icon: '🎨',
      description: 'I like adding creativity to my projects through layouts, colors, and interactive features.'
    }
  ];

  const skills = [
    'HTML', 'CSS', 'JavaScript', 'React',
    'PHP', 'MySQL', 'Python', 'Leaflet'
  ];

  return (
    <section className="about-section">
      <div className="about-heading">
        <p className="about-label">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
        <p className="about-subtitle">
          A little introduction about the person behind the screen :)
        </p>
      </div>

      <div className="about-main">
        <div className="about-image-container">
          <img
            src="/images/aboutImage.png"
            alt="Sitting on a laptop illustration"
            className="about-image"
          />
          <div className="image-caption">
            ✨ Just a little bit of me!
          </div>
        </div>

        <div className="about-description">
          <h3>Hello there! 👋</h3>
          <p>{data.about}</p>

          <p>
            I'm always curious about how things work and how technology
            can turn simple ideas into something useful. I'm still learning,
            experimenting, and improving one project at a time.
          </p>

          <div className="about-details">
            <div>
              <span>🎓</span>
              <p><strong>Currently</strong>IT Student</p>
            </div>

            <div>
              <span>💡</span>
              <p><strong>Interested in</strong>Web Development</p>
            </div>

            <div>
              <span>🚀</span>
              <p><strong>Goal</strong>Keep Growing</p>
            </div>
          </div>

          <a className="about-contact-btn" href="mailto:lxevlrl13@gmail.com">
            Let's Connect <span>↗</span>
          </a>
        </div>

      </div>

      <div className="about-interests">
        <h3>Things I Enjoy <span>♡</span></h3>
        <p className="section-subtitle">
          Click on a card to discover more!
        </p>

        <div className="interest-grid">
          {interests.map((item) => (
            <button
              type="button"
              className={`interest-card ${
                activeCard === item.title ? 'active' : ''
              }`}
              key={item.title}
              onClick={() =>
                setActiveCard(
                  activeCard === item.title ? '' : item.title
                )
              }
            >
              <span className="interest-icon">{item.icon}</span>
              <h4>{item.title}</h4>

              {activeCard === item.title && (
                <p>{item.description}</p>
              )}

              <span className="card-hint">
                {activeCard === item.title ? 'Click to close ↑' : 'Click to explore ↓'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="about-skills">
        <h3>My Tech Toolbox 🧰</h3>
        <p className="section-subtitle">
          Technologies I've been learning and working with.
        </p>

        <div className="skill-list">
          {skills.map((skill) => (
            <span className="skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="about-footer">
        <h3>Still learning. Still building. Still dreaming. ✨</h3>
        <p>Thanks for stopping by and getting to know me!</p>
      </div>

    </section>
  );
}

export default About;
