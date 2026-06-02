import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, FileText, MessageSquare } from 'lucide-react';

const SLIDES = [
  '/mainHero.webp',
  '/hospital.webp'
];

const WORDS = ['Priority', 'Mission', 'Promise', 'Commitment', 'Purpose', 'Passion'];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const cycle = setInterval(() => {
      setWordVisible(false);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % WORDS.length);
        setWordVisible(true);
      }, 400);
    }, 2200);
    return () => clearInterval(cycle);
  }, []);

  return (
    <section id="hero" style={{
      position: 'relative',
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
    }}>

      {/* ── Slideshow background ── */}
      <AnimatePresence mode="sync">
        <motion.img
          key={slide}
          src={SLIDES[slide]}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
            zIndex: 0,
          }}
        />
      </AnimatePresence>

      {/* Dark overlay gradient for text readability */}
      <div className="hero-overlay" style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '120px 24px 80px',
        width: '100%',
        boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '620px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            style={{
              fontWeight: 700,
              fontSize: 'clamp(40px, 5.5vw, 72px)',
              color: '#ffffff',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            Your Health,{' '}
            <br />
            Our{' '}
            <span
              className="hero-priority"
              style={{
                display: 'inline-block',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
                opacity: wordVisible ? 1 : 0,
                transform: wordVisible ? 'translateY(0)' : 'translateY(12px)',
              }}
            >
              {WORDS[wordIndex]}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            style={{
              color: 'rgba(255,255,255,0.75)',
              fontSize: '17px',
              lineHeight: 1.75,
              fontWeight: 300,
              maxWidth: '480px',
              margin: 0,
            }}
          >
            Experience world-class healthcare with our team of expert doctors and state-of-the-art facilities across 20+ specialties.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="hero-btns"
          style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
          >
            {/* Primary */}
            <a href="#appointment" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 24px',
              borderRadius: '10px',
              textDecoration: 'none',
              background: '#0d6986',
              color: '#fff',
              fontWeight: 600,
              fontSize: '15px',
              transition: 'background 0.2s, transform 0.2s',
              whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#0a5670'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#0d6986'; e.currentTarget.style.transform = 'none'; }}
            >
              <Calendar size={18} strokeWidth={2} />
              Book Appointment
            </a>

            {/* Ghost: Lab Results */}
            <a href="#lab" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 24px',
              borderRadius: '10px',
              textDecoration: 'none',
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              color: '#fff',
              border: '1.5px solid rgba(255,255,255,0.25)',
              fontWeight: 500,
              fontSize: '15px',
              transition: 'background 0.2s, transform 0.2s',
              whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'none'; }}
            >
              <FileText size={18} strokeWidth={2} />
              Lab Results
            </a>

            {/* Ghost: Enquiry */}
            <a href="#footer" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 24px',
              borderRadius: '10px',
              textDecoration: 'none',
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              color: '#fff',
              border: '1.5px solid rgba(255,255,255,0.25)',
              fontWeight: 500,
              fontSize: '15px',
              transition: 'background 0.2s, transform 0.2s',
              whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'none'; }}
            >
              <MessageSquare size={18} strokeWidth={2} />
              Enquiry
            </a>
          </motion.div>
        </div>

      </div>

      {/* Slide indicators — anchored to section bottom-right */}
      <div style={{
        position: 'absolute',
        bottom: '36px',
        right: '24px',
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
        zIndex: 3,
      }}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setSlide(i)}
            style={{
              width: i === slide ? '28px' : '8px',
              height: '8px',
              borderRadius: '4px',
              border: 'none',
              cursor: 'pointer',
              background: i === slide ? '#fff' : 'rgba(255,255,255,0.35)',
              padding: 0,
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      <style>{`
        .hero-priority {
          background: linear-gradient(90deg, #4db8d4, #7dd3e8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-overlay {
          background: linear-gradient(90deg, rgba(10,31,60,0.82) 0%, rgba(10,31,60,0.55) 55%, rgba(10,31,60,0.2) 100%);
        }
        @media (max-width: 640px) {
          .hero-overlay {
            background: linear-gradient(to bottom, rgba(10,31,60,0.45) 0%, rgba(10,31,60,0.72) 45%, rgba(10,31,60,0.88) 100%) !important;
          }
          #hero h1 { font-size: clamp(36px, 10vw, 52px) !important; }
          #hero p { font-size: 15px !important; }
          #hero a { font-size: 13px !important; padding: 12px 18px !important; }
        }
      `}</style>
    </section>
  );
}
