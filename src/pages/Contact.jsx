
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

function Contact({ data }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const policy = data.privacyPolicy;

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/raisinasaurus' },
    { name: 'Facebook', url: 'https://facebook.com/alexandra.villareal.7923/' },
    { name: 'Instagram', url: 'https://instagram.com/' }
  ];

  const handleChange = (e) => {
    setForm({
      form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!privacyAccepted) {
      setStatus('Please acknowledge the Privacy Notice.');
      return;
    }

    setLoading(true);
    setStatus('');

    try {
      await emailjs.send(
        'service_7wyxivd',
        'template_a087w6w',
        form,
        'wKW82crYJhB-mf79d'
      );

      setStatus('Message sent successfully! Thank you for reaching out.');

      setForm({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      setPrivacyAccepted(false);

    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('Unable to send your message. Please try again.');

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="content-section contact-section">

      <div className="contact-heading">
        <h2>Let's Connect</h2>
        <p>{data.contact.message}</p>
      </div>

      <div className="contact-container">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">
          <h3>Get in Touch</h3>

          <p>
            Have a question, project idea, or opportunity?
            Feel free to send me a message!
          </p>

          <a
            href={`mailto:${data.contact.email}`}
            className="contact-email"
          >
            {data.contact.email}
          </a>

          <h3>Find Me Online</h3>

          <div className="social-links">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                {social.name} ↗
              </a>
            ))}
          </div>
        </div>

        {/* CONTACT FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <h3>Send Me a Message</h3>

          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="What is this about?"
              value={form.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          {/* PRIVACY CHECKBOX */}
          <div className="privacy-checkbox">
            <input
              type="checkbox"
              id="privacy"
              checked={privacyAccepted}
              onChange={(e) => setPrivacyAccepted(e.target.checked)}
              required
            />

            <label htmlFor="privacy">
              I have read and understood the{' '}
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                  setShowPrivacy(true);
                }}
              >
                Privacy Notice
              </a>{' '}
              regarding the collection and use of my information.
            </label>
          </div>

          <button
            type="submit"
            className="contact-submit"
            disabled={loading || !privacyAccepted}
          >
            {loading ? 'Sending...' : 'Send Message ↗'}
          </button>

          {status && (
            <p className="contact-status" role="status">
              {status}
            </p>
          )}

        </form>
      </div>

      {/* PRIVACY NOTICE POPUP */}
      {showPrivacy && (
        <div
          className="privacy-overlay"
          onClick={() => setShowPrivacy(false)}
        >
          <div
            className="privacy-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-title"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="privacy-modal-header">
              <div>
                <span>LEGAL INFORMATION</span>
                <h2 id="privacy-title">
                  {policy?.title || 'Privacy Policy'}
                </h2>
                <p>Last Updated: {policy?.lastUpdated || 'December 10, 2026'}</p>
              </div>

              <button
                type="button"
                className="privacy-close"
                onClick={() => setShowPrivacy(false)}
                aria-label="Close Privacy Notice"
              >
                ×
              </button>
            </div>

            <div className="privacy-modal-body">

              <p className="privacy-intro">
                {policy?.introduction}
              </p>

              {policy?.sections?.map((section, index) => (
                <div className="privacy-item" key={index}>
                  <h3>{section.heading}</h3>
                  <p>{section.content}</p>
                </div>
              ))}

              <div className="privacy-contact">
                <h3>Privacy Inquiries</h3>
                <p>For privacy-related concerns, contact:</p>
                <a href={`mailto:${policy?.contactEmail || data.contact.email}`}>
                  {policy?.contactEmail || data.contact.email}
                </a>
              </div>

            </div>

            <div className="privacy-modal-footer">
              <button
                type="button"
                className="privacy-agree"
                onClick={() => {
                  setPrivacyAccepted(true);
                  setShowPrivacy(false);
                }}
              >
                I Agree
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

export default Contact;
