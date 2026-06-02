import React from 'react';

export default function EmergencyBanner() {
  return (
    <div style={{
      background: '#0a1f3c',
      color: 'rgba(255,255,255,0.7)',
      padding: '6px 0',
      fontSize: '12px',
      fontFamily: "'Inter', system-ui, sans-serif",
      letterSpacing: '0.03em',
      position: 'relative',
      zIndex: 100,
      lineHeight: 1.2,
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'nowrap',
        gap: '6px',
      }}>
        {/* Left: emergency + phones */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: '#ef4444', display: 'inline-block',
              animation: 'blink 1.2s ease-in-out infinite',
              flexShrink: 0,
            }} />
            <span style={{ color: '#ef4444', fontWeight: 500, whiteSpace: 'nowrap' }}>Emergency 24×7</span>
          </span>
          <span className="banner-sep" style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
          <a href="tel:+917902805100"
            style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', whiteSpace: 'nowrap' }}
            onMouseEnter={e => e.target.style.color = '#fff'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.75)'}
          >+91 79028 05100</a>
          <span className="banner-phone2" style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
          <a href="tel:04832805100" className="banner-phone2"
            style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', whiteSpace: 'nowrap' }}
            onMouseEnter={e => e.target.style.color = '#fff'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.75)'}
          >0483 280 5100</a>
        </div>

        {/* Right: hours */}
        <div className="banner-right" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexShrink: 0 }}>
          <span style={{ whiteSpace: 'nowrap' }}>OP: 10 AM – 5 PM</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
          <span style={{ color: '#d4882a', whiteSpace: 'nowrap' }}>Evening OP Available</span>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        @media (max-width: 600px) {
          .banner-phone2 { display: none !important; }
          .banner-right { display: none !important; }
        }
      `}</style>
    </div>
  );
}
