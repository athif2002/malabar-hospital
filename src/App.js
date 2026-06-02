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
    </div>
  );
}

export default App;
