
import React, { useState } from 'react';
import './App.css';

import { portfolioData } from './data/portfolioData';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';

function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return (
          <Home
            data={portfolioData}
            setCurrentPage={setCurrentPage}
          />
        );

      case 'About':
        return <About data={portfolioData} />;

      case 'Projects':
        return <Projects data={portfolioData} />;

      case 'Contact':
        return <Contact data={portfolioData} />;

      case 'PrivacyPolicy':
        return <PrivacyPolicy data={portfolioData} />;

      default:
        return (
          <Home
            data={portfolioData}
            setCurrentPage={setCurrentPage}
          />
        );
    }
  };

  return (
    <div
      className="portfolio"
      style={{
        background: `
          radial-gradient(circle at 15% 20%, rgba(124,58,237,0.15), transparent 35%),
          radial-gradient(circle at 85% 70%, rgba(99,102,241,0.12), transparent 35%),
          #0b0b16
        `,
        color: '#f5f3ff',
        '--shadow-elevation-high': '0 15px 45px rgba(124,58,237,0.25)'
      }}
    >
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        nickname={portfolioData.nickname}
      />

      <main>
        {renderPage()}
      </main>

      <Footer data={portfolioData} />
    </div>
  );
}

export default App;
