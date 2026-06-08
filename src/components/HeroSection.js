// ─── HeroSection.js ──────────────────────────────────────────────
// Carbon Sense: Smarter Sustainable Transportation
// Full-viewport hero with animated gradient bg, stats, and CTAs.
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

// Floating particles
function Particle({ x, y, size, delay }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.6), transparent)',
        pointerEvents: 'none',
      }}
      animate={{ y: [-10, 10, -10], opacity: [0.3, 0.8, 0.3] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

// Animated counter
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 20);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count.toLocaleString()}{suffix}</>;
}

const STATS = [
  { value: 5000,  suffix: '+',    label: 'Users Tracked'      },
  { value: 35,    suffix: '%',    label: 'Avg. Emission Reduction' },
  { value: 98,    suffix: '%',    label: 'ML Accuracy'         },
  { value: 200,   suffix: ' kg',  label: 'Avg. Monthly CO₂ Saved' },
];

const FEATURES = [
  { icon: '🤖', title: 'Transportation ML Model', desc: 'Random Forest trained on 5,000+ transportation data points' },
  { icon: '�', title: 'Carbon Dashboard',       desc: 'Track your personal carbon footprint and sustainability progress' },
  { icon: '�', title: 'Public Transport Analysis', desc: 'BMTC bus, Namma Metro, cycling, and walking alternatives' },
  { icon: '🚚', title: 'Fleet Management',       desc: 'Track and optimize emissions for multiple vehicles and fleets' },
  { icon: '🌍', title: 'Bengaluru Analytics',    desc: 'City-level transportation emissions and sustainability insights' },
  { icon: '🎮', title: 'Gamification',           desc: 'Earn badges, track progress, and compete for sustainability rankings' },
];

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: `${4 + Math.random() * 8}px`,
  delay: Math.random() * 3,
}));

// SVG Icon renderer
function FeatureIcon({ icon }) {
  const icons = {
    brain: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-4.44 2.5 2.5 0 0 1 4.44 4.44 2.5 2.5 0 0 1 1.32 4.24 3 3 0 0 1-.34 5.58 2.5 2.5 0 0 1-2.96 3.08 2.5 2.5 0 0 1-4.96-.44V4.5A2.5 2.5 0 0 1 9.5 2z"/>
      </svg>
    ),
    route: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        <path d="M2 12h20"/>
      </svg>
    ),
    bus: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
        <circle cx="7" cy="17" r="2"/>
        <circle cx="17" cy="17" r="2"/>
        <path d="M5 17h2"/>
        <path d="M15 17h2"/>
      </svg>
    ),
    fleet: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13"/>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    analytics: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3v18h18"/>
        <path d="M18 17V9"/>
        <path d="M13 17V5"/>
        <path d="M8 17v-3"/>
      </svg>
    ),
    dashboard: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18"/>
        <path d="M9 21V9"/>
      </svg>
    ),
    badge: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="7"/>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
      </svg>
    ),
    input: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
    ai: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
        <path d="M12 12 2.1 12a10 10 0 0 0 9.9 10"/>
        <path d="M12 12 12 2.1a10 10 0 0 0 10 9.9"/>
      </svg>
    ),
    lightbulb: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 18h6"/>
        <path d="M10 22h4"/>
        <path d="M12 2a7 7 0 0 0-7 7c0 2 1 3.5 2 4.5V17h10v-3.5c1-1 2-2.5 2-4.5a7 7 0 0 0-7-7z"/>
      </svg>
    ),
  };
  // Map emoji strings to icon names for backward compatibility
  const emojiMap = {
    '🤖': 'brain',
    '�': 'dashboard',
    '🚌': 'bus',
    '🚚': 'fleet',
    '🌍': 'analytics',
    '🎮': 'badge',
    '📝': 'input',
    '💡': 'lightbulb',
  };
  const iconKey = emojiMap[icon] || icon;
  return icons[iconKey] || icons.brain;
}

export default function HeroSection({ onNavigate }) {
  return (
    <div className="page">
      {/* ── Hero ── */}
      <div className="hero-bg">
        {/* Background orbs */}
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />

        {/* Particle field */}
        {PARTICLES.map((p) => (
          <Particle key={p.id} {...p} />
        ))}

        {/* Grid overlay */}
        <div
          style={{
            position: 'absolute', inset: 0, opacity: 0.03,
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="section" style={{ width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
            {/* Tag */}
            <motion.div {...fadeUp(0.1)} style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
              <span className="section-tag">AI-POWERED SUSTAINABLE TRANSPORTATION PLATFORM</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 {...fadeUp(0.2)} style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: 24, fontWeight: 900 }}>
              Smarter Routes.{' '}
              <span className="gradient-text">Greener Journeys.</span>
              <br />
              Sustainable Bengaluru.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              {...fadeUp(0.35)}
              style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.7 }}
            >
              AI-powered transportation intelligence for Bengaluru. Optimize routes, analyze public transport alternatives,
              and reduce your carbon footprint with data-driven mobility recommendations.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.5)}
              style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
            >
              <button
                className="btn-primary"
                onClick={() => onNavigate('transport')}
                id="hero-transport-cta"
                style={{ fontSize: '1rem', padding: '14px 32px' }}
              >
                Track Transport Emissions
              </button>
              <button
                className="btn-secondary"
                onClick={() => onNavigate('dashboard')}
                id="hero-dashboard-cta"
                style={{ fontSize: '1rem', padding: '14px 32px' }}
              >
                View Dashboard
              </button>
              <button
                className="btn-secondary"
                onClick={() => onNavigate('public-transport')}
                id="hero-public-cta"
                style={{ fontSize: '1rem', padding: '14px 32px' }}
              >
                Public Transport Options
              </button>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              {...fadeUp(0.65)}
              style={{ marginTop: 48, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}
            >
              {['No sign-up required', 'Real-time carbon tracking', 'Your data stays private'].map((t, i) => (
                <span
                  key={i}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border)',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="section" style={{ padding: '48px 24px' }}>
          <div className="grid-2" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="stat-number">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Features ── */}
      <div className="section">
        <div className="section-header">
          <span className="section-tag">FEATURES</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginTop: 12 }}>
            Everything you need for{' '}
            <span className="gradient-text">sustainable mobility</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: 12, fontSize: '1.05rem' }}>
            Built with real ML inference and Bengaluru-specific transportation data.
          </p>
        </div>

        <div className="grid-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              className="glass-card"
              style={{ padding: 28 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="feature-icon"><FeatureIcon icon={f.icon} /></div>
              <h3 style={{ fontSize: '1rem', marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── How It Works ── */}
      <div style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="section">
          <div className="section-header">
            <span className="section-tag">HOW IT WORKS</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginTop: 12 }}>
              From inputs to <span className="gradient-text">AI insights</span> in 3 steps
            </h2>
          </div>

          <div className="grid-3" style={{ gap: 32 }}>
            {[
              { n: '01', title: 'Enter Your Travel Data', desc: 'Input your vehicle type, daily commute distance, travel frequency, and traffic conditions.', icon: 'input' },
              { n: '02', title: 'AI Analyzes Emissions', desc: 'Our transportation ML model calculates your carbon footprint and identifies optimization opportunities.', icon: 'ai' },
              { n: '03', title: 'Get Smart Recommendations', desc: 'Receive route alternatives, public transport options, and personalized sustainability insights.', icon: 'lightbulb' },
            ].map((s, i) => (
              <motion.div
                key={i}
                style={{ textAlign: 'center' }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div
                  style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'var(--gradient-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 20px',
                    boxShadow: 'var(--shadow-glow)',
                  }}
                >
                  <FeatureIcon icon={s.icon} />
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--green-400)', letterSpacing: '0.1em', marginBottom: 8 }}>
                  STEP {s.n}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA Banner ── */}
      <div className="section">
        <motion.div
          className="glass-card"
          style={{
            padding: '56px 48px', textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(59,130,246,0.08) 100%)',
            borderColor: 'rgba(16,185,129,0.2)',
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBottom: 16 }}>
            Ready to transform your <span className="gradient-text">transportation impact?</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: '1.05rem' }}>
            Join thousands of Bengaluru commuters making smarter, greener travel choices.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn-primary"
              onClick={() => onNavigate('transport')}
              id="footer-cta-transport"
              style={{ fontSize: '1.05rem', padding: '14px 36px' }}
            >
              Track Emissions →
            </button>
            <button
              className="btn-secondary"
              onClick={() => onNavigate('dashboard')}
              id="footer-cta-dashboard"
              style={{ fontSize: '1.05rem', padding: '14px 36px' }}
            >
              View Dashboard →
            </button>
          </div>
        </motion.div>
      </div>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '32px 24px',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.875rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, alignItems: 'center', marginBottom: 8 }}>
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2"/>
            <path d="M10 16L14 20L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <strong style={{ color: 'var(--text-secondary)' }}>Carbon Sense: Smarter Sustainable Transportation</strong>
        </div>
        <p>AI-Powered Transportation Intelligence for Bengaluru · Built with React + Flask + scikit-learn</p>
        <p style={{ marginTop: 4 }}>Emission factors based on BCAP methodology & IPCC standards</p>
      </footer>
    </div>
  );
}
