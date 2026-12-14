
import React, { useState, useEffect } from 'react';

function Home({ data, setCurrentPage }) {
  const roles = ['Greetings Hooomans','it is I!....','An IT Student from Strat',':)'];
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {

    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 100 : 150;
    if (!isDeleting && text === currentRole) {
      typingSpeed = 5000;
    }

    const timer = setTimeout(() => {

      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text.length === currentRole.length) {
          setIsDeleting(true);
        }
      }
      else {
        setText(currentRole.substring(0, text.length - 1));

        if (text.length === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);

  }, [text, isDeleting, roleIndex]);

  return (
    <section className="hero">
      <div className="hero-content">
        <p
          className="eyebrow"
          style={{
            color: '#899cf0',
            letterSpacing: '4px',
            fontWeight: '600'
          }}
        >
          {data.greeting}
        </p>

        <h1>
          {data.title}
          <span style={{ display: 'block', color: '#a78bfa' }}>
            {data.subtitle}
          </span>
        </h1>
        <p className="typing-text">
          {text}
          <span className="typing-cursor">|</span>
        </p>
        <p className="description">
          {data.description}
        </p>
      </div>

     <button
  type="button"
  className="avatar-link"
  onClick={() => {
    setCurrentPage('About');
  }}
  aria-label="Go to About page"
>
  <img
    src="/images/profile.png"
    alt="My profile avatar"
    className="profile-avatar"
  />
</button>

    </section>
  );
}

export default Home;