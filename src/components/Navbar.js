import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Departments', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Facilities', href: '#whyus' },
  { label: 'Insurance', href: '#insurance' },
  { label: 'Contact', href: '#footer' },
];

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: '0',
          left: 0,
          right: 0,
          zIndex: 99,
          background: scrolled ? '#fff' : 'rgba(255,255,255,0.97)',
          borderBottom: '1px solid #e5e7eb',
          boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.07)' : 'none',
          transition: 'box-shadow 0.3s',
        }}
      >
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}>
          {/* Logo */}
          <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <motion.img
              src="/logo.png"
              alt="Malabar Hospital Logo"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              style={{
                width: '42px',
                height: '42px',
                objectFit: 'contain',
                flexShrink: 0,
              }}
            />
            <div>
              <div style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontWeight: 700,
                fontSize: '15px',
                color: '#0a1f3c',
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
              }}>Malabar Hospital</div>
              <div style={{
                fontSize: '10px',
                color: '#78909c',
                letterSpacing: '0.08em',
                fontFamily: "'Inter', system-ui, sans-serif",
                textTransform: 'uppercase',
              }}>Manjeri · NABH</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul style={{
            display: 'flex',
            gap: '0',
            listStyle: 'none',
            alignItems: 'center',
            margin: 0,
            padding: 0,
          }} className="desktop-nav">
            {NAV_LINKS.map(link => (
              <li key={link.label}>
                <a href={link.href} style={{
                  display: 'block',
                  padding: '8px 14px',
                  color: '#374151',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                  letterSpacing: '0.01em',
                  borderRadius: '6px',
                  transition: 'background 0.15s, color 0.15s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#f4f9fc'; e.currentTarget.style.color = '#0d6986'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#374151'; }}
                >{link.label}</a>
              </li>
            ))}
          </ul>

          {/* CTA + Phone */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="desktop-cta-wrap">
            <a href="tel:+917902805100" style={{
              color: '#0d6986',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              79028 05100
            </a>
            <motion.a
              href="#appointment"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: '#0d6986',
                color: '#fff',
                padding: '9px 18px',
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 600,
                transition: 'background 0.2s',
                whiteSpace: 'nowrap',
                display: 'inline-block',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#0a5670'}
              onMouseLeave={e => e.currentTarget.style.background = '#0d6986'}
            >
              Book Appointment
            </motion.a>
          </div>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger" style={{
            background: 'none',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            cursor: 'pointer',
            padding: '8px 10px',
            display: 'none',
            flexDirection: 'column',
            gap: '4px',
          }}>
            {[0,1,2].map(i => (
              <span key={i} style={{ display: 'block', width: '20px', height: '1.5px', background: '#374151', borderRadius: '2px' }} />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '0',
              left: 0,
              right: 0,
              bottom: 0,
              background: '#fff',
              zIndex: 98,
              display: 'flex',
              flexDirection: 'column',
              padding: '76px 32px 40px',
              gap: '0',
              overflowY: 'auto',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: '#0a1f3c',
                  textDecoration: 'none',
                  fontSize: '22px',
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontWeight: 700,
                  padding: '16px 0',
                  borderBottom: '1px solid #f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                {link.label}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="#0d6986" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <a href="#appointment" onClick={() => setMenuOpen(false)} style={{
                background: '#0d6986',
                color: '#fff',
                padding: '14px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '15px',
                textAlign: 'center',
              }}>Book Appointment</a>
              <a href="tel:+917902805100" style={{
                border: '1.5px solid #0d6986',
                color: '#0d6986',
                padding: '14px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '15px',
                textAlign: 'center',
              }}>Call: +91 79028 05100</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .desktop-cta-wrap { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
