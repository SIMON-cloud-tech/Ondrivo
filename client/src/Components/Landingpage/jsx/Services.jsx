// ──────────────────────────────────────────────────────────────
//  src/Components/Landingpage/jsx/Services.jsx
//  Ondrivo — LIMS, QC software and formulation consulting
// ──────────────────────────────────────────────────────────────

import React, { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  FiCode,
  FiCheckCircle,
  FiDatabase,
  FiTrendingUp,
  FiGrid,
  FiClipboard,
  FiShield,
} from 'react-icons/fi';
import '../css/Services.css';

// ── PRICING: change prices HERE ONLY. Every card reads from this block. ──
// Rule of thumb: price = (days of work x your day rate) + about 30% buffer
// for revisions. Never list a price you would resent working for.
const PRICING = {
  coaPackage: { price: 'From KES 45,000', period: 'one-time' },
  lims: { price: 'From KES 150,000', period: 'one-time' },
  dashboard: { price: 'From KES 80,000', period: 'one-time' },
  support: { price: 'From KES 5,000', period: 'per month' },
  formulation: { price: 'From KES 10,000', period: 'per product' },
  kebsGap: { price: 'From KES 10,000', period: 'per assessment' },
};

// Pilot offer for the first clients. Set PILOT_OPEN to false once filled.
const PILOT_OPEN = true;
const PILOT_PRICE = 'KES 25,000';
const PILOT_SLOTS = 3;

const Services = ({ variant = 'full' }) => {
  const isLight = variant === 'light';
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestedTrack = searchParams.get('track'); // 'software' | 'formulation' | null

  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const heroRef = useRef(null);

  // Reset on every render so stale cards are never observed
  cardsRef.current = [];

  // ── Software plans (only features that are built or scoped with you) ──
  const softwarePlans = [
    {
      id: 'coa-batch-records',
      category: 'software',
      icon: <FiShield size={32} />,
      title: 'Digital COA & Batch Records',
      ...PRICING.coaPackage,
      description:
        'Replace paper and spreadsheets with a digital record of each lot, its test results and a signed Certificate of Analysis.',
      note: PILOT_OPEN
        ? `Pilot offer: the first ${PILOT_SLOTS} clients get this package at ${PILOT_PRICE} in exchange for a short case study.`
        : null,
      features: isLight
        ? ['Lot and batch records', 'Pass/fail against your spec', 'Approval before release', 'Signed COA with QR check']
        : [
            'Lot and batch records for your products',
            'Sample and test result entry against your specification',
            'Automatic pass/fail judgement of results',
            'Approval step before a certificate is released',
            'Signed Certificate of Analysis as a PDF',
            'QR label with a public page buyers can use to verify a certificate',
            'User roles for lab staff, approvers and managers',
          ],
      cta: "Let's Talk",
      highlight: true,
      badge: 'Start here',
    },
    {
      id: 'lims',
      category: 'software',
      icon: <FiDatabase size={32} />,
      title: 'Laboratory LIMS',
      ...PRICING.lims,
      description:
        'A fuller laboratory system, scoped around how your lab actually works. Scope and price are agreed in writing before any work starts.',
      note: null,
      features: isLight
        ? ['Sample tracking', 'Test result recording', 'Report generation', 'Scoped to your lab']
        : [
            'Sample tracking from receipt to result',
            'Test result recording and reports',
            'Optional modules, quoted separately: reagent inventory, equipment calibration logs, audit trail',
            'Export to PDF, Excel and CSV',
            'Discovery call first, so you only pay for what your lab needs',
          ],
      cta: "Let's Talk",
      highlight: false,
    },
    {
      id: 'process-dashboard',
      category: 'software',
      icon: <FiTrendingUp size={32} />,
      title: 'Process Dashboard',
      ...PRICING.dashboard,
      description:
        'Record process readings and see trends, so drift in yield or quality shows up before a batch is lost.',
      note: null,
      features: isLight
        ? ['Reading entry or CSV upload', 'Trend charts', 'Out-of-limit alerts', 'Yield tracking']
        : [
            'Readings entered by form or uploaded as CSV (temperature, pH, yield and similar)',
            'Trend charts and history by batch',
            'Alerts when a reading goes outside limits you set',
            'Yield tracking per batch',
            'Login with roles for operators and managers',
            'Live sensor or API integration is scoped and quoted separately',
          ],
      cta: "Let's Talk",
      highlight: false,
    },
    {
      id: 'support',
      category: 'software',
      icon: <FiCode size={32} />,
      title: 'Support & Updates',
      ...PRICING.support,
      description:
        'For clients already using an Ondrivo system: someone who keeps it running and makes small changes as your work changes.',
      note: null,
      features: [
        'Fixes for bugs found in the delivered system',
        'Small changes and adjustments each month',
        'Backups and basic monitoring of the hosted system',
        'Larger new features are quoted separately',
      ],
      cta: "Let's Talk",
      highlight: false,
    },
  ];

  // ── Formulation & consulting plans ──
  const formulationPlans = [
    {
      id: 'product-formulation',
      category: 'formulation',
      icon: <FiGrid size={32} />,
      title: 'Product Formulation',
      ...PRICING.formulation,
      description:
        'Hands-on formulation and troubleshooting for cleaners, soaps and other chemical products, built for your raw materials and market.',
      note: null,
      features: isLight
        ? ['Custom formulation', 'Cost & ratio optimization', 'Stability troubleshooting', 'Formula kept private']
        : [
            'Formulation of cleaners, sprays, soaps and similar products',
            'Troubleshooting existing formulas for performance or stability',
            'Ratio and cost optimization using the raw materials you can source',
            'Guidance on shelf-life and stability testing',
            'Your formula stays private and is not sold elsewhere',
            'Laboratory testing, where required, is done at a suitable lab and billed separately',
          ],
      cta: "Let's Talk",
      highlight: false,
    },
    {
      id: 'kebs-prep',
      category: 'formulation',
      icon: <FiClipboard size={32} />,
      title: 'KEBS Readiness Assessment',
      ...PRICING.kebsGap,
      description:
        'Find out what stands between your product and KEBS certification before you apply. KEBS and accredited labs do the certifying; this prepares you for it.',
      note: null,
      features: [
        'Review of your product and records against the relevant Kenya Standard',
        'Labelling and documentation checklist',
        'A written list of gaps and what to fix first',
        'Steps and documents to prepare, confirmed with KEBS before you apply',
      ],
      cta: "Let's Talk",
      highlight: false,
    },
  ];

  // ── Light variant: fork, don't blend — 2 software + 1 formulation teaser ──
  const lightDisplayPlans = [softwarePlans[0], softwarePlans[1], formulationPlans[0]];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('plan-visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    const currentCards = cardsRef.current;
    currentCards.forEach((card) => card && observer.observe(card));
    if (heroRef.current) observer.observe(heroRef.current);

    return () => {
      currentCards.forEach((card) => card && observer.unobserve(card));
      if (heroRef.current) observer.unobserve(heroRef.current);
    };
  }, [requestedTrack, isLight]);

  // Pass the plan id so the contact page knows which service was asked about
  const handleCtaClick = (planId) => navigate(`/contact?service=${planId}`);
  const handleViewAll = () => navigate('/services');
  const handleConsultation = () => navigate('/contact');

  const renderCard = (plan, index) => (
    <div
      key={plan.id}
      className={`plan-card ${plan.highlight ? 'plan-highlight' : ''}`}
      ref={(el) => (cardsRef.current[index] = el)}
    >
      {plan.highlight && <div className="plan-badge">{plan.badge || 'Start here'}</div>}
      <div className="plan-icon">{plan.icon}</div>
      <h3 className="plan-title">{plan.title}</h3>
      <div className="plan-price">
        <span className="plan-price-amount">{plan.price}</span>
        <span className="plan-price-period"> / {plan.period}</span>
      </div>
      <p className="plan-description">{plan.description}</p>
      {plan.note && (
        <p className="plan-description" style={{ fontStyle: 'italic' }}>
          {plan.note}
        </p>
      )}
      <ul className="plan-features">
        {plan.features.map((feature, i) => (
          <li key={i} className="plan-feature">
            <FiCheckCircle className="feature-icon" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        className={`plan-cta ${plan.highlight ? 'cta-highlight' : ''}`}
        onClick={() => handleCtaClick(plan.id)}
      >
        {plan.cta}
      </button>
    </div>
  );

  return (
    <section className={`services-section ${isLight ? 'services-light' : 'services-full'}`} ref={sectionRef}>
      <div className="services-container">
        {/* ── HERO (Full version only) ── */}
        {!isLight && (
          <div className="services-hero" ref={heroRef}>
            <div className="services-hero-content">
              <span className="services-hero-badge">My Services</span>
              <h1 className="services-hero-title">
                Two disciplines, <span className="highlight">one standard</span>
              </h1>
              <p className="services-hero-subtitle">
                Software for labs and plants, and hands-on product formulation and KEBS
                readiness for chemical businesses. I only take on work I can deliver
                and stand behind.
              </p>
            </div>
          </div>
        )}

        {/* ── Header ── */}
        <div className="services-header">
          <h2 className="services-title">{isLight ? 'My Services' : 'Choose a Service'}</h2>
          <p className="services-subtitle">
            {isLight
              ? 'Practical software and hands-on formulation for labs, plants and product businesses.'
              : 'From digital COAs to product formulation: pick the track that fits what you need.'}
          </p>
        </div>

        {isLight ? (
          <div className="services-grid grid-3">
            {lightDisplayPlans.map((plan, index) => renderCard(plan, index))}
          </div>
        ) : (
          <>
            {/* ── Software group ── */}
            {(!requestedTrack || requestedTrack === 'software') && (
              <div className="services-group">
                <h3 className="services-group-title">💻 Software Services</h3>
                <div className="services-grid grid-4">
                  {softwarePlans.map((plan, index) => renderCard(plan, index))}
                </div>
              </div>
            )}

            {/* ── Formulation group ── */}
            {(!requestedTrack || requestedTrack === 'formulation') && (
              <div className="services-group">
                <h3 className="services-group-title">🧪 Formulation & Industrial Consulting</h3>
                <div className="services-grid grid-2">
                  {formulationPlans.map((plan, index) =>
                    renderCard(plan, index + softwarePlans.length)
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {/* ── Bottom CTA ── */}
        <div className="services-bottom">
          {isLight ? (
            <>
              <p className="services-bottom-text">
                Need a digital COA system, or help formulating your product? I do both.
              </p>
              <button className="services-bottom-cta" onClick={handleViewAll}>
                View All Services →
              </button>
            </>
          ) : (
            <>
              <p className="services-bottom-text">
                Not sure which service fits? Tell me about your product or lab and I will
                say honestly whether I can help. No obligation.
              </p>
              <p className="services-bottom-text" style={{ fontSize: '0.85rem', opacity: 0.8 }}>
                Prices are starting points and are confirmed in writing before work begins.
                I prepare and advise; certification is done by KEBS and accredited laboratories.
              </p>
              <button className="services-bottom-cta" onClick={handleConsultation}>
                Get a Free Consultation →
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
