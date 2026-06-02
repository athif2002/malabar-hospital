import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '20+', label: 'Specialties', icon: '⚕️' },
  { value: '50+', label: 'Expert Doctors', icon: '👨‍⚕️' },
  { value: '40,000+', label: 'Patients / Year', icon: '❤️' },
  { value: '24×7', label: 'Emergency Care', icon: '🚨' },
  { value: 'NABH', label: 'Accredited', icon: '🏅' },
  { value: '15+', label: 'Years of Service', icon: '⭐' },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function StatsBar() {
  return (
    <section style={{ background: '#f4f9fc', padding: '0', overflow: 'hidden' }}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '0',
          borderTop: '1px solid rgba(13,105,134,0.1)',
          borderBottom: '1px solid rgba(13,105,134,0.1)',
        }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            variants={item}
            style={{
              padding: '28px 16px',
              textAlign: 'center',
              borderRight: i < stats.length - 1 ? '1px solid rgba(13,105,134,0.1)' : 'none',
              transition: 'background 0.25s',
              cursor: 'default',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(13,105,134,0.05)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div style={{ fontSize: '20px', marginBottom: '6px' }}>{stat.icon}</div>
            <div style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: 800,
              fontSize: '26px',
              color: '#0d6986',
              lineHeight: 1,
              marginBottom: '5px',
            }}>{stat.value}</div>
            <div style={{
              color: '#78909c',
              fontSize: '11px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}>{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
