import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const doctors = [
  {
    name: 'Dr. P.K. Asif Masood',
    designation: 'Senior Consultant',
    specialty: 'General Medicine',
    qualifications: 'MBBS, MD (Internal Medicine)',
    experience: '18+ years',
    available: 'Mon – Sat, 10 AM – 2 PM',
    photo: '/asif.webp',
    color: '#0d6986',
  },
  {
    name: 'Dr. Hydar Kunnummal',
    designation: 'Orthopaedic Surgeon',
    specialty: 'Orthopaedics',
    qualifications: 'MBBS, MS (Orthopaedics)',
    experience: '15+ years',
    available: 'Mon – Fri, 10 AM – 4 PM',
    photo: '/hyder.webp',
    color: '#0a5670',
  },
  {
    name: 'Dr. Rajesh Menon',
    designation: 'Chief Surgeon',
    specialty: 'General Surgery',
    qualifications: 'MBBS, MS (Surgery)',
    experience: '20+ years',
    available: 'Tue, Thu, Sat, 9 AM – 1 PM',
    photo: '/rajesh.webp',
    color: '#d4882a',
  },
  {
    name: 'Dr. K.M. Abdul Jaleel',
    designation: 'Head of Paediatrics',
    specialty: 'Paediatrics',
    qualifications: 'MBBS, MD (Paediatrics), DNB',
    experience: '16+ years',
    available: 'Mon – Sat, 3 PM – 6 PM',
    photo: '/jaleel.webp',
    color: '#2d7a5f',
  },
];

const cardGrid = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function DoctorCard({ doc }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '24px',
      padding: '36px 28px 28px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0',
      boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
      border: '1px solid rgba(0,0,0,0.06)',
      transition: 'box-shadow 0.3s ease, transform 0.3s ease',
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 48px rgba(0,0,0,0.14)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 32px rgba(0,0,0,0.08)'; e.currentTarget.style.transform = 'none'; }}
    >
      {/* Circular photo */}
      <div style={{
        width: '140px',
        height: '140px',
        borderRadius: '50%',
        overflow: 'hidden',
        marginBottom: '24px',
        flexShrink: 0,
        background: '#f0ece6',
      }}>
        <img
          src={doc.photo}
          alt={doc.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        />
      </div>

      {/* Name */}
      <h3 style={{
        fontSize: '22px',
        fontWeight: 700,
        color: '#0a1f3c',
        letterSpacing: '-0.02em',
        textAlign: 'center',
        marginBottom: '14px',
        lineHeight: 1.2,
      }}>{doc.name}</h3>

      {/* Specialty pill */}
      <div style={{
        display: 'inline-block',
        padding: '6px 18px',
        borderRadius: '100px',
        border: '1.5px solid #d4b896',
        background: '#fdf6ee',
        color: '#a07040',
        fontSize: '13px',
        fontWeight: 500,
        marginBottom: '12px',
      }}>{doc.specialty}</div>

      {/* Designation */}
      <div style={{
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: '#94a3b8',
        marginBottom: '20px',
      }}>{doc.designation}</div>

      {/* Divider */}
      <div style={{
        width: '40px',
        height: '1.5px',
        background: '#e5e7eb',
        borderRadius: '2px',
        marginBottom: '20px',
      }} />

      {/* Book button */}
      <a
        href="#appointment"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          width: '100%',
          padding: '14px',
          borderRadius: '100px',
          background: '#0a3d4f',
          color: '#fff',
          textDecoration: 'none',
          fontSize: '14px',
          fontWeight: 600,
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#0d6986'}
        onMouseLeave={e => e.currentTarget.style.background = '#0a3d4f'}
      >
        <Calendar size={16} strokeWidth={2} />
        Book an Appointment
      </a>
    </div>
  );
}

export default function Doctors() {
  return (
    <section id="doctors" style={{ background: '#f4f9fc', padding: '90px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '52px', flexWrap: 'wrap', gap: '20px' }}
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
              Our Physicians
            </div>
            <h2 style={{
              fontWeight: 700,
              fontSize: 'clamp(32px, 4vw, 52px)',
              color: '#0a1f3c',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}>
              Meet the{' '}
              <span className="doc-heading-gradient">Specialists</span>
            </h2>
          </div>
          <a href="#appointment" style={{
            background: '#0d6986',
            color: '#fff',
            padding: '12px 24px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '14px',
            transition: 'background 0.2s',
            whiteSpace: 'nowrap',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#0a5670'}
            onMouseLeave={e => e.currentTarget.style.background = '#0d6986'}
          >
            Book a Consultation →
          </a>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={cardGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="doc-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
          }}
        >
          {doctors.map((doc, i) => (
            <motion.div key={i} variants={cardItem}>
              <DoctorCard doc={doc} />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            marginTop: '40px',
            background: '#fff',
            border: '1px solid rgba(13,105,134,0.12)',
            borderRadius: '14px',
            padding: '28px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: '#0a1f3c' }}>
              50+ specialists across all departments
            </div>
            <div style={{ color: '#78909c', fontSize: '14px', marginTop: '4px', fontWeight: 300 }}>
              View the full physician directory or call us to find the right doctor for you.
            </div>
          </div>
          <a href="tel:+917902805100" style={{
            background: 'transparent',
            border: '1.5px solid #0d6986',
            color: '#0d6986',
            padding: '11px 22px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '12px',
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            transition: 'all 0.2s',
            fontWeight: 500,
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#0d6986'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0d6986'; }}
          >
            Call to Find a Doctor →
          </a>
        </motion.div>
      </div>

      <style>{`
        .doc-heading-gradient {
          background: linear-gradient(90deg, #0d6986, #1a8ba8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        @media (max-width: 900px) {
          .doc-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .doc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
