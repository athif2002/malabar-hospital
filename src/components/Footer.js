import React from 'react';

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Departments', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Facilities', href: '#whyus' },
  { label: 'Insurance', href: '#insurance' },
  { label: 'Gallery', href: '#footer' },
  { label: 'Careers', href: '#footer' },
  { label: 'News', href: '#footer' },
];

const depts = [
  'Cardiology', 'Orthopaedics', 'Neurology', 'OBG & Gynaecology',
  'Paediatrics', 'General Surgery', 'Gastroenterology', 'Pulmonology',
];

export default function Footer() {
  return (
    <footer id="footer" style={{ background: '#0a1f3c', color: '#fff', padding: '72px 0 0', position: 'relative', overflow: 'hidden' }}>
      {/* Teal top accent */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, #0d6986, #d4882a, #0d6986)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.4fr',
          gap: '56px',
          marginBottom: '56px',
        }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
              <div style={{
                width: '42px', height: '42px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #0d6986, #d4882a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3v18M3 12h18" stroke="white" strokeWidth="2.8" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 700, fontSize: '17px', color: '#fff', lineHeight: 1.1 }}>Malabar Hospital</div>
                <div style={{ fontSize: '10px', color: '#0d6986', letterSpacing: '0.1em', fontFamily: "'Inter', system-ui, sans-serif", textTransform: 'uppercase' }}>NABH Accredited · Manjeri</div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: 1.75, marginBottom: '24px', fontWeight: 300, maxWidth: '280px' }}>
              Delivering compassionate, world-class healthcare to Malappuram and beyond.{' '}
              <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.25)' }}>"You are in Safe Hands."</em>
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
                <a key={i} href="#footer" style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '15px', textDecoration: 'none', transition: 'background 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(13,105,134,0.25)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                >{icon}</a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#d4882a', fontFamily: "'Inter', system-ui, sans-serif", fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px' }}>
              {quickLinks.map(link => (
                <li key={link.label}>
                  <a href={link.href} style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '14px', fontWeight: 300, transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                  >
                    → {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 style={{ color: '#d4882a', fontFamily: "'Inter', system-ui, sans-serif", fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>Departments</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px' }}>
              {depts.map(dept => (
                <li key={dept}>
                  <a href="#departments" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '14px', fontWeight: 300, transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                  >{dept}</a>
                </li>
              ))}
              <li><a href="#departments" style={{ color: '#0d6986', fontSize: '13px', textDecoration: 'none', fontFamily: "'Inter', system-ui, sans-serif" }}>+12 more →</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#d4882a', fontFamily: "'Inter', system-ui, sans-serif", fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em', marginBottom: '4px' }}>ADDRESS</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', lineHeight: 1.65, fontWeight: 300 }}>
                  Door No 16/45A, Rajeev Gandhi Bypass Rd,<br />Karuvambram P.O, Manjeri,<br />Malappuram – 676123, Kerala
                </div>
              </div>
              <div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em', marginBottom: '4px' }}>PHONE</div>
                <a href="tel:+917902805100" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', textDecoration: 'none', display: 'block', fontWeight: 300 }}>+91 7902805100</a>
                <a href="tel:04832805100" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', textDecoration: 'none', fontWeight: 300 }}>0483 2805100</a>
              </div>
              <div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em', marginBottom: '4px' }}>EMAIL</div>
                <a href="mailto:mjimalabar@gmail.com" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', textDecoration: 'none', fontWeight: 300 }}>mjimalabar@gmail.com</a>
              </div>

              <a href="tel:+917902805100" style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: '10px', padding: '12px 16px', textDecoration: 'none',
                transition: 'background 0.2s', marginTop: '4px',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.18)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
              >
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', animation: 'blink 1.2s ease-in-out infinite', flexShrink: 0 }} />
                <div>
                  <div style={{ color: '#ef4444', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.08em' }}>EMERGENCY</div>
                  <div style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>24×7 Available</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '22px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px', fontWeight: 300 }}>
            © 2024 Malabar Hospital (Pvt) Ltd. · All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy Policy', 'Terms of Use', 'NABH Certificate'].map(link => (
              <a key={link} href="#footer" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontSize: '12px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
              >{link}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 600px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
