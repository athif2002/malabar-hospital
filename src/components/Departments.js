import React, { useState } from 'react';
import { motion } from 'framer-motion';

const departments = [
  { name: 'Cardiology', icon: '🫀', desc: 'Advanced cardiac diagnostics & interventional procedures.' },
  { name: 'Orthopaedics', icon: '🦴', desc: 'Joint replacements, fracture care & sports medicine.' },
  { name: 'Neurology', icon: '🧠', desc: 'Stroke management, neuro diagnostics & brain care.' },
  { name: 'OBG & Gynaecology', icon: '🌸', desc: "Women's healthcare from prenatal to advanced surgery." },
  { name: 'Paediatrics', icon: '👶', desc: 'Neonatal ICU & dedicated child healthcare specialists.' },
  { name: 'General Surgery', icon: '🔬', desc: 'Laparoscopic & open surgeries with minimal recovery.' },
  { name: 'Gastroenterology', icon: '💊', desc: 'Digestive disorders with advanced endoscopic services.' },
  { name: 'Pulmonology', icon: '🫁', desc: 'Respiratory care for asthma, COPD & lung conditions.' },
  { name: 'Nephrology', icon: '💧', desc: 'Kidney disease management & dialysis services.' },
  { name: 'ENT & Head/Neck Surgery', icon: '👂', desc: 'Surgical & medical ear, nose, throat & neck care.' },
  { name: 'Urology', icon: '⚕️', desc: 'Minimally invasive urological procedures & care.' },
  { name: 'Psychiatry', icon: '🧩', desc: 'Confidential counselling & psychiatric treatment.' },
  { name: 'Neuro Surgery', icon: '⚡', desc: 'Precision brain & spinal surgeries.' },
  { name: 'Radiology', icon: '📡', desc: 'CT, MRI, digital X-ray & ultrasound imaging.' },
  { name: 'Physiotherapy', icon: '🤸', desc: 'Rehabilitation & chronic pain management.' },
  { name: 'Neonatology', icon: '🍼', desc: 'Specialised NICU care for premature newborns.' },
  { name: 'Dermatology', icon: '✨', desc: 'Skin care & cosmetic dermatology treatments.' },
  { name: 'General Medicine', icon: '🩺', desc: 'Comprehensive internal medicine & preventive care.' },
  { name: 'Anaesthesia', icon: '💉', desc: 'Safe & pain-free anaesthetic care for all surgeries.' },
  { name: 'Family Medicine', icon: '👨‍👩‍👧', desc: 'Holistic primary care for all ages & generations.' },
];

const cardGrid = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const cardItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function Departments() {
  const [hovered, setHovered] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? departments : departments.slice(0, 6);

  return (
    <section id="departments" style={{ background: '#fff', padding: '90px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '56px', flexWrap: 'wrap', gap: '24px' }}
        >
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#0d6986',
              fontSize: '12px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}>
              <div style={{ width: '24px', height: '2px', background: '#d4882a', borderRadius: '2px' }} />
              Our Specialties
            </div>
            <h2 style={{
              fontWeight: 700,
              fontSize: 'clamp(32px, 4vw, 52px)',
              color: '#0a1f3c',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}>
              Comprehensive Care,{' '}
              <span className="dept-heading-gradient">Across Every Specialty</span>
            </h2>
          </div>
          <p style={{
            color: '#78909c',
            fontSize: '15px',
            lineHeight: 1.7,
            maxWidth: '300px',
            fontWeight: 300,
          }}>
            20+ departments staffed by Kerala's leading specialists — all under one roof in Manjeri.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={cardGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="dept-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
          }}
        >
          {visible.map((dept, i) => (
            <motion.div
              key={i}
              variants={cardItem}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: 'relative',
                background: hovered === i
                  ? 'linear-gradient(135deg, #0a1f3c 0%, #0d4f6b 100%)'
                  : '#f8fafb',
                borderRadius: '20px',
                padding: '32px 28px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: hovered === i ? 'translateY(-6px)' : 'none',
                boxShadow: hovered === i
                  ? '0 24px 56px rgba(10,31,60,0.2)'
                  : '0 1px 3px rgba(0,0,0,0.05)',
                border: `1.5px solid ${hovered === i ? 'transparent' : 'rgba(0,0,0,0.06)'}`,
                overflow: 'hidden',
              }}
            >
              {/* Accent line top */}
              <div style={{
                position: 'absolute',
                top: 0, left: '28px',
                width: hovered === i ? '48px' : '32px',
                height: '3px',
                background: '#d4882a',
                borderRadius: '0 0 3px 3px',
                transition: 'width 0.3s ease',
              }} />

              {/* Icon bubble */}
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: hovered === i ? 'rgba(255,255,255,0.1)' : 'rgba(13,105,134,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                fontSize: '26px',
                transition: 'background 0.3s',
              }}>
                {dept.icon}
              </div>

              <h3 style={{
                fontWeight: 700,
                fontSize: '17px',
                color: hovered === i ? '#fff' : '#0a1f3c',
                marginBottom: '10px',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                transition: 'color 0.3s',
              }}>{dept.name}</h3>

              <p style={{
                color: hovered === i ? 'rgba(255,255,255,0.55)' : '#94a3b8',
                fontSize: '13px',
                lineHeight: 1.65,
                fontWeight: 300,
                transition: 'color 0.3s',
                margin: 0,
              }}>{dept.desc}</p>

              {/* Arrow on hover */}
              <div style={{
                marginTop: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: '#d4882a',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.04em',
                opacity: hovered === i ? 1 : 0,
                transform: hovered === i ? 'translateX(0)' : 'translateX(-8px)',
                transition: 'all 0.3s ease',
              }}>
                Book Consultation
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="#d4882a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button
            onClick={() => setShowAll(!showAll)}
            style={{
              background: 'transparent',
              border: '1.5px solid #0d6986',
              color: '#0d6986',
              padding: '12px 32px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '12px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: 500,
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#0d6986'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0d6986'; }}
          >
            {showAll ? 'Show Less' : `View All ${departments.length} Departments`}
          </button>
        </div>
      </div>

      <style>{`
        .dept-heading-gradient {
          background: linear-gradient(90deg, #0d6986, #1a8ba8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        @media (max-width: 768px) {
          .dept-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .dept-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
