import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Departments from './components/Departments';
import Doctors from './components/Doctors';
import WhyUs from './components/WhyUs';
import Appointment from './components/Appointment';
import Insurance from './components/Insurance';
import Footer from './components/Footer';
function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <Departments />
        <Doctors />
        <WhyUs />
        <Appointment />
        <Insurance />
      </main>
      <Footer />
      <div style={{ background: '#111', color: '#0f0', textAlign: 'center', padding: '6px', fontSize: '11px', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
        DEBUG MODE — overflow fix v2
      </div>
    </div>
  );
}

export default App;
