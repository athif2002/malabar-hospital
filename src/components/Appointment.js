import React, { useState } from 'react';
import { motion } from 'framer-motion';

const departments = [
  'General Medicine', 'General Surgery', 'Orthopaedics', 'OBG & Gynaecology',
  'Paediatrics', 'Cardiology', 'Neurology', 'Gastroenterology', 'Dermatology',
  'ENT & Head/Neck Surgery', 'Urology', 'Psychiatry', 'Pulmonology',
  'Nephrology', 'Neuro Surgery', 'Radiology', 'Physiotherapy', 'Other',
];

const TYPE_OPTIONS = [
  { id: 'consultation', label: 'Consultation', icon: '🩺' },
  { id: 'emergency', label: 'Emergency', icon: '🚨' },
  { id: 'lab-test', label: 'Lab Test', icon: '🧪' },
];

const inputBase = {
  width: '100%',
  background: '#f8fafb',
  border: '1.5px solid #e2e8f0',
  borderRadius: '9px',
  padding: '12px 14px',
  color: '#0a1f3c',
  fontSize: '14px',
  fontFamily: "'Inter', system-ui, sans-serif",
  outline: 'none',
  transition: 'border-color 0.2s, background 0.2s',
  boxSizing: 'border-box',
};

const contactItems = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="#0d6986" strokeWidth="1.8"/><circle cx="12" cy="10" r="3" stroke="#0d6986" strokeWidth="1.8"/></svg>
    ),
    label: 'Address',
    value: '16/45A, Rajeev Gandhi Bypass Rd, Karuvambram, Manjeri, Malappuram – 676123',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="#0d6986" strokeWidth="1.8" strokeLinecap="round"/></svg>
    ),
    label: 'Phone',
    value: '+91 7902805100 · 0483 2805100',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#0d6986" strokeWidth="1.8"/><polyline points="22,6 12,13 2,6" stroke="#0d6986" strokeWidth="1.8" strokeLinecap="round"/></svg>
    ),
    label: 'Email',
    value: 'mjimalabar@gmail.com',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#0d6986" strokeWidth="1.8"/><polyline points="12,6 12,12 16,14" stroke="#0d6986" strokeWidth="1.8" strokeLinecap="round"/></svg>
    ),
    label: 'OP Hours',
    value: '10 AM – 5 PM | Evening OP now available',
  },
];

export default function Appointment() {
  const [form, setForm] = useState({ name: '', phone: '', dept: '', date: '', type: 'consultation' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', phone: '', dept: '', date: '', type: 'consultation' });
  };

  return (
    <section id="appointment" style={{ background: '#fff', padding: '90px 0' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.1fr',
          gap: '72px',
          alignItems: 'start',
        }}>

          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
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
              Appointments
            </div>

            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700,
              fontSize: 'clamp(32px, 3.5vw, 52px)',
              color: '#0a1f3c',
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
              marginBottom: '20px',
            }}>
              Book Your<br />
              <em style={{ fontStyle: 'italic', color: '#0d6986' }}>Consultation</em><br />
              Today.
            </h2>

            <p style={{ color: '#78909c', fontSize: '15px', lineHeight: 1.75, marginBottom: '36px', fontWeight: 300 }}>
              Get expert care from our 50+ specialists across 20 departments. Walk in or book ahead — we're ready for you.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {contactItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                  style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}
                >
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: 'rgba(13,105,134,0.07)',
                    border: '1px solid rgba(13,105,134,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>{item.icon}</div>
                  <div>
                    <div style={{ color: '#b0bec5', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '3px' }}>{item.label}</div>
                    <div style={{ color: '#374151', fontSize: '14px', fontWeight: 400 }}>{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{
              background: '#f8fafb',
              border: '1px solid rgba(0,0,0,0.07)',
              borderRadius: '20px',
              padding: '36px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '48px 0' }}
              >
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%',
                  background: '#dcfce7', border: '2px solid #22c55e',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px', fontSize: '28px',
                }}>✓</div>
                <div style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: '22px', color: '#0a1f3c', fontWeight: 700, marginBottom: '10px' }}>
                  Request Received!
                </div>
                <p style={{ color: '#78909c', fontSize: '14px', fontWeight: 300 }}>
                  Our team will confirm your appointment within 2 hours via phone.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ color: '#0a1f3c', fontFamily: "'Inter', system-ui, sans-serif", fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>
                    Book an Appointment
                  </div>
                  <div style={{ color: '#78909c', fontSize: '13px', fontWeight: 300 }}>Fill out the form — we'll call to confirm your slot.</div>
                </div>

                {/* Type tabs */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '22px', background: '#fff', padding: '4px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  {TYPE_OPTIONS.map(t => (
                    <button key={t.id} type="button"
                      onClick={() => setForm({ ...form, type: t.id })}
                      style={{
                        flex: 1,
                        padding: '9px 6px',
                        borderRadius: '7px',
                        border: 'none',
                        cursor: 'pointer',
                        background: form.type === t.id ? '#0d6986' : 'transparent',
                        color: form.type === t.id ? '#fff' : '#78909c',
                        fontSize: '12px',
                        fontFamily: "'Inter', system-ui, sans-serif",
                        letterSpacing: '0.04em',
                        fontWeight: 500,
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px',
                      }}>
                      <span>{t.icon}</span> {t.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ display: 'block', color: '#546e7a', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Name *</label>
                    <input required type="text" placeholder="Your name" value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      style={inputBase}
                      onFocus={e => { e.target.style.borderColor = '#0d6986'; e.target.style.background = '#fff'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafb'; }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: '#546e7a', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Phone *</label>
                    <input required type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      style={inputBase}
                      onFocus={e => { e.target.style.borderColor = '#0d6986'; e.target.style.background = '#fff'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafb'; }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', color: '#546e7a', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Department</label>
                  <select value={form.dept} onChange={e => setForm({ ...form, dept: e.target.value })}
                    style={{ ...inputBase, color: form.dept ? '#0a1f3c' : '#94a3b8' }}
                    onFocus={e => { e.target.style.borderColor = '#0d6986'; e.target.style.background = '#fff'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafb'; }}
                  >
                    <option value="" disabled>Select department</option>
                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', color: '#546e7a', fontSize: '11px', fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Preferred Date</label>
                  <input type="date" value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    style={inputBase}
                    onFocus={e => { e.target.style.borderColor = '#0d6986'; e.target.style.background = '#fff'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafb'; }}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01, backgroundColor: '#0a5670' }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    width: '100%',
                    background: '#0d6986',
                    color: '#fff',
                    border: 'none',
                    padding: '14px',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '14px',
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(13,105,134,0.3)',
                  }}
                >
                  Confirm Appointment Request
                </motion.button>

                <p style={{ color: '#b0bec5', fontSize: '12px', textAlign: 'center', marginTop: '14px', fontWeight: 300 }}>
                  We'll call within 2 hours to confirm your slot.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
