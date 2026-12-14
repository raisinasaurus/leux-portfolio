
import React from 'react';

function PrivacyPolicy({ data }) {
  const policy = data.privacyPolicy;

  if (!policy) {
    return (
      <section className="privacy-section">
        <h2>Privacy Policy</h2>
        <p>Privacy policy information is unavailable.</p>
      </section>
    );
  }

  return (
    <section className="privacy-section">
      <div className="privacy-header">
        <h1>{policy.title}</h1>
        <p>Last Updated: {policy.lastUpdated}</p>
      </div>

      <div className="privacy-card">
        <p className="privacy-intro">{policy.introduction}</p>

        {policy.sections.map((section, index) => (
          <div className="privacy-item" key={index}>
            <h3>{section.heading}</h3>
            <p>{section.content}</p>
          </div>
        ))}

        <div className="privacy-contact">
          <h3>Privacy Inquiries</h3>
          <p>For privacy-related concerns, contact:</p>
          <a href={`mailto:${policy.contactEmail}`}>
            {policy.contactEmail}
          </a>
        </div>
      </div>
    </section>
  );
}

export default PrivacyPolicy;
