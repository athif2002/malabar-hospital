import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: '🏅',
    title: 'NABH Accredited',
    desc: 'National Accreditation Board certification — the gold standard of healthcare quality in India.',
  },
  {
    icon: '🔬',
    title: 'Advanced Diagnostics',
    desc: 'Digital X-ray, 3T MRI, multi-slice CT, colour Doppler, and an on-site NABL-certified lab.',
  },
  {
    icon: '🚨',
    title: '24×7 Emergency',
    desc: 'Round-the-clock emergency department with dedicated trauma bays and rapid-response teams.',
  },
  {
    icon: '🛡️',
    title: 'Cashless Insurance',
    desc: 'Empanelled with Star Health, Future Generali, Medi-Assist, Reliance, FHPL, GHPL and more.',
  },
  {
    icon: '📱',
    title: 'Digital Health',
    desc: 'Book appointments, access lab results, and manage your health records — all online.',
  },
  {
    icon: '🤝',
    title: 'Compassionate Care',
    desc: 'A patient-first culture built on trust, transparency, and treating every individual with dignity.',
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const featureGrid = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const featureItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function WhyUs() {
  return (
    <section id="whyus" style={{ background: '#fff', padding: '90px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative watermark */}
      <div style={{
        position: 'absolute',
        right: '-60px',
        top: '50%',
        transform: 'translateY(-50%)',
        fontFamily: "'Inter', system-ui, sans-serif",
        fontWeight: 900,
        fontSize: '220px',
        color: 'rgba(13,105,134,0.04)',
        pointerEvents: 'none',
        userSelect: 'none',
        lineHeight: 1,
        letterSpacing: '-0.05em',
      }}>CARE</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          style={{ display: 'flex', alignItems: 'flex-end', gap: '60px', marginBottom: '64px', flexWrap: 'wrap' }}
        >
          <div style={{ flex: '1 1 380px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#0d6986',
              fontSize: '12px',
              fontFamily: "'Inter', system-ui, sans-serif",
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}>
              <div style={{ width: '24px', height: '2px', background: '#d4882a', borderRadius: '2px' }} />
              Why Choose Us
            </div>
            <h2 style={{
              fontWeight: 700,
              fontSize: 'clamp(32px, 4vw, 52px)',
              color: '#0a1f3c',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}>
              Care You Can{' '}
              <span className="whyus-gradient">Trust</span>
            </h2>
          </div>
          <p style={{
            flex: '1 1 280px',
            color: '#78909c',
            fontSize: '15px',
            lineHeight: 1.75,
            fontWeight: 300,
            maxWidth: '340px',
          }}>
            We've built Malappuram's most trusted hospital by combining clinical excellence with genuine compassion — every single day.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={featureGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="why-feature-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'rgba(0,0,0,0.06)',
            borderRadius: '18px',
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,0.06)',
          }}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={featureItem}
              style={{
                background: '#fff',
                padding: '36px 32px',
                transition: 'background 0.25s',
                cursor: 'default',
                position: 'relative',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#f4f9fc';
                e.currentTarget.querySelector('.feat-icon-wrap').style.background = '#0d6986';
                e.currentTarget.querySelector('.feat-icon').style.filter = 'brightness(10)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.querySelector('.feat-icon-wrap').style.background = 'rgba(13,105,134,0.08)';
                e.currentTarget.querySelector('.feat-icon').style.filter = 'none';
              }}
            >
              <div className="feat-icon-wrap" style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'rgba(13,105,134,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                transition: 'background 0.25s',
              }}>
                <span className="feat-icon" style={{ fontSize: '24px', transition: 'filter 0.25s' }}>{f.icon}</span>
              </div>
              <h3 style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontWeight: 700,
                fontSize: '19px',
                color: '#0a1f3c',
                marginBottom: '10px',
                letterSpacing: '-0.01em',
              }}>{f.title}</h3>
              <p style={{ color: '#78909c', fontSize: '14px', lineHeight: 1.7, fontWeight: 300 }}>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Facility photo gallery */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            marginTop: '48px',
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr',
            gridTemplateRows: '200px',
            gap: '10px',
            borderRadius: '16px',
            overflow: 'hidden',
          }}
          className="facility-gallery"
        >
          {[
            { src: '/ward.webp', label: 'ICU Ward' },
            { src: '/room.webp', label: 'Patient Room' },
            { src: '/ot.webp', label: 'Operation Theatre' },
          ].map((img, i) => (
            <div key={i} style={{ position: 'relative', overflow: 'hidden', borderRadius: '0' }}>
              <img src={img.src} alt={img.label} style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.4s ease',
                display: 'block',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '24px 16px 12px',
                background: 'linear-gradient(to top, rgba(10,31,60,0.75) 0%, transparent 100%)',
              }}>
                <span style={{
                  color: '#fff',
                  fontSize: '12px',
                  fontFamily: "'Inter', system-ui, sans-serif",
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                }}>{img.label}</span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Two CTA strips */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            marginTop: '48px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
          }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #0a1f3c, #0d4f6b)',
            borderRadius: '16px',
            padding: '32px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '12px',
              background: 'rgba(240,168,69,0.15)',
              border: '1px solid rgba(240,168,69,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              flexShrink: 0,
            }}>🚨</div>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px', marginBottom: '4px', fontWeight: 300 }}>Round-the-clock care</div>
              <a href="tel:+917902805100" style={{ color: '#f0a845', fontSize: '20px', fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 700, textDecoration: 'none' }}>
                +91 79028 05100
              </a>
            </div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #0d6986, #0a5670)',
            borderRadius: '16px',
            padding: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px', marginBottom: '4px', fontWeight: 300 }}>View your test reports</div>
              <div style={{ color: '#fff', fontFamily: "'Inter', system-ui, sans-serif", fontSize: '20px', fontWeight: 700 }}>Lab Results Portal</div>
            </div>
            <a href="#lab" style={{
              background: '#fff',
              color: '#0d6986',
              padding: '11px 20px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '13px',
              whiteSpace: 'nowrap',
              transition: 'opacity 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Access Now →
            </a>
          </div>
        </motion.div>
      </div>

      <style>{`
        .whyus-gradient {
          background: linear-gradient(90deg, #0d6986, #1a8ba8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        @media (max-width: 900px) {
          .why-feature-grid { grid-template-columns: 1fr 1fr !important; }
          .why-cta-strip { grid-template-columns: 1fr !important; }
          .facility-gallery { grid-template-columns: 1fr 1fr !important; grid-template-rows: 160px 160px !important; }
        }
        @media (max-width: 600px) {
          .why-feature-grid { grid-template-columns: 1fr !important; }
          .facility-gallery { grid-template-columns: 1fr !important; grid-template-rows: 180px 140px 140px !important; }
        }
      `}</style>
    </section>
  );
}
