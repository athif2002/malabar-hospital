import React from 'react';
import { motion } from 'framer-motion';

const insurers = [
  { name: 'Star Health', abbr: 'SH', color: '#dc2626' },
  { name: 'Future Generali', abbr: 'FG', color: '#16a34a' },
  { name: 'GHPL', abbr: 'GH', color: '#2563eb' },
  { name: 'Medi-Assist', abbr: 'MA', color: '#d4882a' },
  { name: 'Reliance', abbr: 'RL', color: '#0d6986' },
  { name: 'FHPL', abbr: 'FH', color: '#7c3aed' },
];

const cardGrid = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const cardItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Insurance() {
  return (
    <section id="insurance" style={{ background: '#f4f9fc', padding: '80px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '52px' }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            color: '#0d6986',
            fontSize: '12px',
            fontFamily: "'Inter', system-ui, sans-serif",
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '14px',
          }}>
            <div style={{ width: '24px', height: '2px', background: '#d4882a', borderRadius: '2px' }} />
            Cashless Coverage
            <div style={{ width: '24px', height: '2px', background: '#d4882a', borderRadius: '2px' }} />
          </div>
          <h2 style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(28px, 3.5vw, 46px)',
            color: '#0a1f3c',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}>
            Seamless Cashless <em style={{ fontStyle: 'italic', color: '#0d6986' }}>Hospitalisation</em>
          </h2>
          <p style={{ color: '#78909c', fontSize: '15px', marginTop: '12px', fontWeight: 300 }}>
            Empanelled with all major insurers. Walk in — we handle the paperwork.
          </p>
        </motion.div>

        {/* Insurer cards */}
        <motion.div
          variants={cardGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: '14px',
            marginBottom: '40px',
          }}
        >
          {insurers.map((ins, i) => (
            <motion.div
              key={i}
              variants={cardItem}
              style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.07)',
                borderRadius: '14px',
                padding: '22px 14px',
                textAlign: 'center',
                transition: 'all 0.25s ease',
                cursor: 'default',
              }}
              whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.09)' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = ins.color + '55'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)'}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: ins.color + '14',
                border: `1px solid ${ins.color}25`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 10px',
                fontFamily: "'Inter', system-ui, sans-serif",
                fontWeight: 700,
                fontSize: '14px',
                color: ins.color,
              }}>{ins.abbr}</div>
              <div style={{ fontSize: '13px', color: '#374151', fontWeight: 500 }}>{ins.name}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Govt note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            background: '#0a1f3c',
            borderRadius: '14px',
            padding: '28px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '10px',
              background: 'rgba(240,168,69,0.12)', border: '1px solid rgba(240,168,69,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px', flexShrink: 0,
            }}>🛡️</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: '15px' }}>Government Schemes Accepted</div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', fontWeight: 300 }}>
                PMJAY (Ayushman Bharat), RSBY & Kerala state schemes · Call to verify coverage
              </div>
            </div>
          </div>
          <a href="tel:+917902805100" style={{
            background: '#d4882a',
            color: '#fff',
            padding: '11px 22px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '13px',
            whiteSpace: 'nowrap',
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#bf7622'}
            onMouseLeave={e => e.currentTarget.style.background = '#d4882a'}
          >
            Verify Insurance →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
