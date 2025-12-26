import React, { useState, useEffect, useRef } from "react";

// Sample data - replace with actual user data
const sampleData = {
  organizationName: "Company_name",
  logoUrl: null,
  platformUsage: {
    minutesOnPlatform: 12450,
    standardsCreated: 8,
    governanceWorkflows: 24,
    assetsConnected: 156,
    riskAssessments: 47,
  },
  riskPosture: {
    totalRisksAssessed: 234,
    risksClosed: 189,
    activeKRIs: 42,
    riskReductionPercent: 67,
  },
  compliance: {
    controlsMapped: 312,
    evidenceItems: 847,
    complianceGapsClosed: 23,
    frameworksUsed: ["ISO 27001", "NDPA", "CBN", "SOC 2"],
  },
  audit: {
    numberOfAudits: 6,
    auditTimeReductionPercent: 45,
    auditFindingsClosed: 31,
  },
  artefacts: {
    totalArtefacts: 523,
  },
  dspm: {
    dataResourcesMonitored: 89,
    dataRisksIdentified: 34,
  },
  governance: {
    governanceWorkflows: 67,
  },
};

const slides = [
  { id: "intro", type: "intro" },
  { id: "platform", type: "platform" },
  { id: "risk", type: "risk" },
  { id: "compliance", type: "compliance" },
  { id: "audit", type: "audit" },
  { id: "artefacts", type: "artefacts" },
  { id: "dspm", type: "dspm" },
  { id: "governance", type: "governance" },
  { id: "outlook", type: "outlook" },
  { id: "thankyou", type: "thankyou" },
];

// Animated counter component
const AnimatedNumber = ({ value, duration = 2000, suffix = "", prefix = "", isVisible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, value, duration]);

  return (
    <span className="animated-number">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

// Slide components with isActive prop for animations
const IntroSlide = ({ data, isActive }) => (
  <div className={`slide slide-intro ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>
    </div>
    <div className="content">
      <div className="org-badge">
        <div className="org-icon">
          {data.logoUrl ? (
            <img src={data.logoUrl} alt={data.organizationName} />
          ) : (
            <span>{data.organizationName.charAt(0)}</span>
          )}
        </div>
      </div>
      <h2 className="greeting">Hey {data.organizationName}!</h2>
      <p className="subtitle">Let's hit rewind on your</p>
      <div className="year-display">
        <span className="year-20">20</span>
        <span className="year-25">25</span>
      </div>
      <p className="tagline">A Year of Stronger Posture, Smarter Decisions</p>
    </div>
    <div className="scroll-indicator">
      <span>Scroll to explore</span>
      <div className="scroll-arrow"></div>
    </div>
  </div>
);

const PlatformSlide = ({ data, isActive }) => (
  <div className={`slide slide-platform ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-ring"></div>
      <div className="shape shape-dot"></div>
      <div className="shape shape-dot-2"></div>
    </div>
    <div className="content">
      <p className="slide-label">Platform Engagement</p>
      <h2 className="headline">You put in the work</h2>
      <div className="big-stat">
        <AnimatedNumber value={data.platformUsage.minutesOnPlatform} isVisible={isActive} />
        <span className="stat-label">minutes on Cybervergent</span>
      </div>
      <div className="stat-grid">
        <div className="stat-item" style={{ animationDelay: "0.1s" }}>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.standardsCreated} isVisible={isActive} />
          </span>
          <span className="stat-desc">Standards Created</span>
        </div>
        <div className="stat-item" style={{ animationDelay: "0.2s" }}>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.governanceWorkflows} isVisible={isActive} />
          </span>
          <span className="stat-desc">Workflows</span>
        </div>
        <div className="stat-item" style={{ animationDelay: "0.3s" }}>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.assetsConnected} isVisible={isActive} />
          </span>
          <span className="stat-desc">Assets Connected</span>
        </div>
        <div className="stat-item" style={{ animationDelay: "0.4s" }}>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.riskAssessments} isVisible={isActive} />
          </span>
          <span className="stat-desc">Risk Assessments</span>
        </div>
      </div>
      <div className="insight-card">
        <p>Your teams used Cybervergent as a day-to-day posture management system, not a one-off audit tool.</p>
      </div>
    </div>
  </div>
);

const RiskSlide = ({ data, isActive }) => (
  <div className={`slide slide-risk ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-shield"></div>
      <div className="shape shape-wave"></div>
      <div className="shape shape-particle-1"></div>
      <div className="shape shape-particle-2"></div>
      <div className="shape shape-particle-3"></div>
    </div>
    <div className="content">
      <p className="slide-label">Risk Posture Management</p>
      <h2 className="headline">Risk? Handled.</h2>
      <div className="hero-stat">
        <div className="reduction-circle">
          <AnimatedNumber value={data.riskPosture.riskReductionPercent} suffix="%" isVisible={isActive} />
        </div>
        <span className="hero-label">High-severity risk reduction</span>
      </div>
      <div className="stat-row">
        <div className="stat-block" style={{ animationDelay: "0.2s" }}>
          <span className="stat-num">
            <AnimatedNumber value={data.riskPosture.totalRisksAssessed} isVisible={isActive} />
          </span>
          <span className="stat-text">Risks Assessed</span>
        </div>
        <div className="stat-block highlight" style={{ animationDelay: "0.3s" }}>
          <span className="stat-num">
            <AnimatedNumber value={data.riskPosture.risksClosed} isVisible={isActive} />
          </span>
          <span className="stat-text">Risks Closed</span>
        </div>
        <div className="stat-block" style={{ animationDelay: "0.4s" }}>
          <span className="stat-num">
            <AnimatedNumber value={data.riskPosture.activeKRIs} isVisible={isActive} />
          </span>
          <span className="stat-text">Active KRIs</span>
        </div>
      </div>
      <div className="outcome-badge">
        <span className="badge-icon">⚡</span>
        <span>Faster identification, smarter prioritization</span>
      </div>
    </div>
  </div>
);

const ComplianceSlide = ({ data, isActive }) => (
  <div className={`slide slide-compliance ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-check"></div>
      <div className="shape shape-glow"></div>
      <div className="shape shape-ring-sm"></div>
    </div>
    <div className="content">
      <p className="slide-label">Compliance & Controls</p>
      <h2 className="headline">Always Audit-Ready</h2>
      <div className="frameworks-display">
        {data.compliance.frameworksUsed.map((fw, i) => (
          <span key={i} className="framework-badge" style={{ animationDelay: `${i * 0.1}s` }}>
            {fw}
          </span>
        ))}
      </div>
      <div className="compliance-stats">
        <div className="comp-stat" style={{ animationDelay: "0.2s" }}>
          <span className="comp-num">
            <AnimatedNumber value={data.compliance.controlsMapped} isVisible={isActive} />
          </span>
          <span className="comp-label">Controls Mapped</span>
        </div>
        <div className="comp-stat featured" style={{ animationDelay: "0.3s" }}>
          <span className="comp-num">
            <AnimatedNumber value={data.compliance.evidenceItems} isVisible={isActive} />
          </span>
          <span className="comp-label">Evidence Items Automated</span>
        </div>
        <div className="comp-stat" style={{ animationDelay: "0.4s" }}>
          <span className="comp-num">
            <AnimatedNumber value={data.compliance.complianceGapsClosed} isVisible={isActive} />
          </span>
          <span className="comp-label">Gaps Closed</span>
        </div>
      </div>
      <div className="insight-card green">
        <p>
          Compliance moved from periodic effort to <strong>continuous assurance</strong>.
        </p>
      </div>
    </div>
  </div>
);

const AuditSlide = ({ data, isActive }) => (
  <div className={`slide slide-audit ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-clock"></div>
      <div className="shape shape-arc"></div>
      <div className="shape shape-sparkle-1"></div>
      <div className="shape shape-sparkle-2"></div>
    </div>
    <div className="content">
      <p className="slide-label">Audit Management</p>
      <h2 className="headline">
        Less Stress,
        <br />
        More Confidence
      </h2>
      <div className="time-saved">
        <div className="time-circle">
          <AnimatedNumber value={data.audit.auditTimeReductionPercent} suffix="%" isVisible={isActive} />
        </div>
        <span className="time-label">Less prep time</span>
      </div>
      <div className="audit-stats">
        <div className="audit-stat" style={{ animationDelay: "0.2s" }}>
          <span className="num">
            <AnimatedNumber value={data.audit.numberOfAudits} isVisible={isActive} />
          </span>
          <span className="label">Audits Executed</span>
        </div>
        <div className="audit-stat" style={{ animationDelay: "0.3s" }}>
          <span className="num">
            <AnimatedNumber value={data.audit.auditFindingsClosed} isVisible={isActive} />
          </span>
          <span className="label">Findings Closed</span>
        </div>
      </div>
      <div className="outcome-badge purple">
        <span>Audits became predictable and easier to pass</span>
      </div>
    </div>
  </div>
);

const ArtefactsSlide = ({ data, isActive }) => (
  <div className={`slide slide-artefacts ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-folder"></div>
      <div className="shape shape-stack"></div>
      <div className="shape shape-doc-1"></div>
      <div className="shape shape-doc-2"></div>
    </div>
    <div className="content">
      <p className="slide-label">Artefact Management</p>
      <h2 className="headline">
        One Source
        <br />
        of Truth
      </h2>
      <div className="artefact-display">
        <div className="artefact-number">
          <AnimatedNumber value={data.artefacts.totalArtefacts} isVisible={isActive} />
        </div>
        <span className="artefact-label">Policies, procedures & evidences centralized</span>
      </div>
      <div className="feature-list">
        <div className="feature" style={{ animationDelay: "0.2s" }}>
          ✓ Version-controlled with full audit trails
        </div>
        <div className="feature" style={{ animationDelay: "0.3s" }}>
          ✓ Enforced approval workflows
        </div>
        <div className="feature" style={{ animationDelay: "0.4s" }}>
          ✓ Zero duplicate documentation
        </div>
      </div>
    </div>
  </div>
);

const DSPMSlide = ({ data, isActive }) => (
  <div className={`slide slide-dspm ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-eye"></div>
      <div className="shape shape-pulse"></div>
      <div className="shape shape-pulse-2"></div>
      <div className="shape shape-data-1"></div>
      <div className="shape shape-data-2"></div>
    </div>
    <div className="content">
      <p className="slide-label">Data Security Posture</p>
      <h2 className="headline">
        No More
        <br />
        Blind Spots
      </h2>
      <div className="dspm-stats">
        <div className="dspm-stat" style={{ animationDelay: "0.2s" }}>
          <span className="dspm-num">
            <AnimatedNumber value={data.dspm.dataResourcesMonitored} isVisible={isActive} />
          </span>
          <span className="dspm-label">Data repositories monitored</span>
        </div>
        <div className="dspm-stat highlight" style={{ animationDelay: "0.3s" }}>
          <span className="dspm-num">
            <AnimatedNumber value={data.dspm.dataRisksIdentified} isVisible={isActive} />
          </span>
          <span className="dspm-label">Data risks identified</span>
        </div>
      </div>
      <div className="insight-card cyan">
        <p>Continuous discovery, classification & faster remediation of exposures.</p>
      </div>
    </div>
  </div>
);

const GovernanceSlide = ({ data, isActive }) => (
  <div className={`slide slide-governance ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-flow"></div>
      <div className="shape shape-connect"></div>
      <div className="shape shape-node-1"></div>
      <div className="shape shape-node-2"></div>
      <div className="shape shape-node-3"></div>
    </div>
    <div className="content">
      <p className="slide-label">Governance & Workflow</p>
      <h2 className="headline">
        From Policy
        <br />
        to Execution
      </h2>
      <div className="workflow-stat">
        <AnimatedNumber value={data.governance.governanceWorkflows} isVisible={isActive} />
        <span className="workflow-label">Automated workflows</span>
      </div>
      <div className="governance-features">
        <div className="gov-feature" style={{ animationDelay: "0.2s" }}>
          <span className="gov-icon">👥</span>
          <span>Cross-team collaboration</span>
        </div>
        <div className="gov-feature" style={{ animationDelay: "0.3s" }}>
          <span className="gov-icon">📊</span>
          <span>Real-time posture visibility</span>
        </div>
        <div className="gov-feature" style={{ animationDelay: "0.4s" }}>
          <span className="gov-icon">🎯</span>
          <span>Tracked ownership</span>
        </div>
      </div>
      <div className="outcome-badge teal">
        <span>Governance that works in practice, not just on paper</span>
      </div>
    </div>
  </div>
);

const OutlookSlide = ({ data, isActive }) => (
  <div className={`slide slide-outlook ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-horizon"></div>
      <div className="shape shape-sun"></div>
      <div className="shape shape-ray-1"></div>
      <div className="shape shape-ray-2"></div>
      <div className="shape shape-ray-3"></div>
    </div>
    <div className="content">
      <p className="slide-label">Looking Ahead</p>
      <h2 className="headline">Ready for 2026</h2>
      <div className="outlook-list">
        <div className="outlook-item" style={{ animationDelay: "0.1s" }}>
          <span className="outlook-icon">🛡️</span>
          <span>Higher regulatory confidence</span>
        </div>
        <div className="outlook-item" style={{ animationDelay: "0.2s" }}>
          <span className="outlook-icon">💰</span>
          <span>Lower cost of compliance</span>
        </div>
        <div className="outlook-item" style={{ animationDelay: "0.3s" }}>
          <span className="outlook-icon">⚡</span>
          <span>Faster time-to-value</span>
        </div>
        <div className="outlook-item" style={{ animationDelay: "0.4s" }}>
          <span className="outlook-icon">🏗️</span>
          <span>Stronger enterprise resilience</span>
        </div>
        <div className="outlook-item" style={{ animationDelay: "0.5s" }}>
          <span className="outlook-icon">✨</span>
          <span>Demonstrable trust posture</span>
        </div>
      </div>
    </div>
  </div>
);

const ThankYouSlide = ({ data, isActive }) => (
  <div className={`slide slide-thankyou ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-confetti-1"></div>
      <div className="shape shape-confetti-2"></div>
      <div className="shape shape-confetti-3"></div>
      <div className="shape shape-confetti-4"></div>
      <div className="shape shape-confetti-5"></div>
      <div className="shape shape-confetti-6"></div>
    </div>
    <div className="content">
      <div className="logo-mark">
        <svg viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="2" />
          <path
            d="M20 30 L28 38 L40 22"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="headline">Thank You</h2>
      <p className="thank-message">for building trust with Cybervergent</p>
      <div className="year-transition">
        <span className="past">2025 was about adoption</span>
        <span className="future">2026 will be about intelligence & scale</span>
      </div>
      <button className="share-btn">Share Your Wrapped</button>
    </div>
  </div>
);

// Progress indicator
const ProgressIndicator = ({ current, total }) => (
  <div className="progress-indicator">
    {Array.from({ length: total }).map((_, i) => (
      <div key={i} className={`progress-dot ${i === current ? "active" : ""} ${i < current ? "completed" : ""}`} />
    ))}
  </div>
);

// Main component
export default function CybervergentWrapped() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [data] = useState(sampleData);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollTop = containerRef.current.scrollTop;
      const slideHeight = window.innerHeight;
      const newSlide = Math.round(scrollTop / slideHeight);
      if (newSlide !== currentSlide && newSlide >= 0 && newSlide < slides.length) {
        setCurrentSlide(newSlide);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, [currentSlide]);

  const renderSlide = (slide, index) => {
    const isActive = index === currentSlide;
    switch (slide.type) {
      case "intro":
        return <IntroSlide data={data} isActive={isActive} />;
      case "platform":
        return <PlatformSlide data={data} isActive={isActive} />;
      case "risk":
        return <RiskSlide data={data} isActive={isActive} />;
      case "compliance":
        return <ComplianceSlide data={data} isActive={isActive} />;
      case "audit":
        return <AuditSlide data={data} isActive={isActive} />;
      case "artefacts":
        return <ArtefactsSlide data={data} isActive={isActive} />;
      case "dspm":
        return <DSPMSlide data={data} isActive={isActive} />;
      case "governance":
        return <GovernanceSlide data={data} isActive={isActive} />;
      case "outlook":
        return <OutlookSlide data={data} isActive={isActive} />;
      case "thankyou":
        return <ThankYouSlide data={data} isActive={isActive} />;
      default:
        return null;
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .wrapped-container {
          width: 100%;
          height: 100vh;
          overflow-y: scroll;
          scroll-snap-type: y mandatory;
          scroll-behavior: smooth;
          background: #0a0f1a;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .slide {
          min-height: 100vh;
          width: 100%;
          scroll-snap-align: start;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .content {
          position: relative;
          z-index: 10;
          max-width: 480px;
          width: 100%;
          text-align: center;
        }

        .floating-shapes {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* ============================================
           GLOBAL ANIMATION STATES
           ============================================ */
        
        .slide.active .content > * {
          animation: slideUp 0.6s ease-out forwards;
        }

        .slide.active .content > *:nth-child(1) { animation-delay: 0.1s; }
        .slide.active .content > *:nth-child(2) { animation-delay: 0.2s; }
        .slide.active .content > *:nth-child(3) { animation-delay: 0.3s; }
        .slide.active .content > *:nth-child(4) { animation-delay: 0.4s; }
        .slide.active .content > *:nth-child(5) { animation-delay: 0.5s; }
        .slide.active .content > *:nth-child(6) { animation-delay: 0.6s; }

        .slide .content > * {
          opacity: 0;
          transform: translateY(30px);
        }

        @keyframes slideUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px) scale(0.5);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px) scale(0.5);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes slideInTop {
          from {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes slideInBottom {
          from {
            opacity: 0;
            transform: translateY(100px) scale(0.5);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 0.3; }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes shimmer {
          0% { opacity: 0.3; }
          50% { opacity: 1; }
          100% { opacity: 0.3; }
        }

        @keyframes waveMove {
          0%, 100% { transform: translateX(0) scaleY(1); }
          50% { transform: translateX(-20px) scaleY(1.1); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(10px); }
        }

        /* ============================================
           INTRO SLIDE
           ============================================ */
        .slide-intro {
          background: linear-gradient(135deg, #0066FF 0%, #0052CC 100%);
        }

        .slide-intro .shape-1 {
          width: 300px;
          height: 300px;
          background: #FF6B4A;
          top: -100px;
          right: -100px;
        }

        .slide-intro .shape-2 {
          width: 200px;
          height: 100px;
          background: #FFB8A8;
          bottom: 30%;
          left: -50px;
          border-radius: 100px 100px 0 0;
        }

        .slide-intro .shape-3 {
          width: 150px;
          height: 75px;
          background: #FFF5F0;
          bottom: 20%;
          left: 10%;
          border-radius: 100px 100px 0 0;
        }

        .slide-intro.active .shape-1 {
          animation: slideInRight 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards, float 6s ease-in-out 1s infinite;
        }

        .slide-intro.active .shape-2 {
          animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s forwards, float 5s ease-in-out 1.2s infinite;
        }

        .slide-intro.active .shape-3 {
          animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards, float 4s ease-in-out 1.4s infinite;
        }

        .org-badge {
          margin-bottom: 1.5rem;
        }

        .org-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          border: 3px solid rgba(255,255,255,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          font-size: 2rem;
          font-weight: 700;
          color: white;
          overflow: hidden;
        }

        .org-icon img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .greeting {
          font-size: 1.5rem;
          color: white;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }

        .subtitle {
          font-size: 1.25rem;
          color: rgba(255,255,255,0.9);
          margin-bottom: 1rem;
        }

        .year-display {
          margin: 1rem 0;
        }

        .year-20, .year-25 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 8rem;
          font-weight: 700;
          line-height: 1;
          display: block;
        }

        .year-20 {
          color: white;
        }

        .year-25 {
          color: #FF6B4A;
          text-shadow: 0 4px 0 #FFB8A8;
        }

        .tagline {
          font-size: 1rem;
          color: rgba(255,255,255,0.8);
          margin-top: 1.5rem;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255,255,255,0.7);
          font-size: 0.875rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          animation: bounce 2s infinite;
        }

        .scroll-arrow {
          width: 24px;
          height: 24px;
          border-right: 2px solid currentColor;
          border-bottom: 2px solid currentColor;
          transform: rotate(45deg);
        }

        /* ============================================
           PLATFORM SLIDE
           ============================================ */
        .slide-platform {
          background: linear-gradient(180deg, #E8F4FF 0%, #D4ECFF 100%);
        }

        .slide-platform .shape-ring {
          width: 400px;
          height: 400px;
          border: 40px solid #0066FF;
          background: transparent;
          bottom: -150px;
          right: -150px;
          opacity: 0.2;
        }

        .slide-platform .shape-dot {
          width: 120px;
          height: 120px;
          background: #FF6B4A;
          top: 10%;
          left: 5%;
        }

        .slide-platform .shape-dot-2 {
          width: 60px;
          height: 60px;
          background: #0066FF;
          top: 25%;
          right: 10%;
          opacity: 0.6;
        }

        .slide-platform.active .shape-ring {
          animation: slideInRight 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards, spin 30s linear 1.2s infinite;
        }

        .slide-platform.active .shape-dot {
          animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s forwards, float 5s ease-in-out 1.1s infinite;
        }

        .slide-platform.active .shape-dot-2 {
          animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s forwards, float 4s ease-in-out 1.1s infinite;
        }

        .slide-label {
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #0066FF;
          margin-bottom: 0.5rem;
        }

        .headline {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2.5rem;
          font-weight: 700;
          color: #0a0f1a;
          line-height: 1.1;
          margin-bottom: 2rem;
        }

        .big-stat {
          margin-bottom: 2rem;
        }

        .big-stat .animated-number {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 4rem;
          font-weight: 700;
          color: #0052CC;
          display: block;
        }

        .stat-label {
          font-size: 1.125rem;
          color: #4A5568;
        }

        .stat-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .stat-item {
          background: white;
          padding: 1rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,102,255,0.1);
          opacity: 0;
          transform: translateY(20px);
        }

        .slide-platform.active .stat-item {
          animation: slideUp 0.5s ease-out forwards;
        }

        .stat-value {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: #0066FF;
          display: block;
        }

        .stat-desc {
          font-size: 0.75rem;
          color: #718096;
        }

        .insight-card {
          background: white;
          padding: 1.25rem;
          border-radius: 16px;
          border-left: 4px solid #0066FF;
          text-align: left;
        }

        .insight-card p {
          font-size: 0.9375rem;
          color: #2D3748;
          line-height: 1.5;
        }

        .insight-card.green {
          border-left-color: #10B981;
        }

        .insight-card.cyan {
          border-left-color: #06B6D4;
        }

        /* ============================================
           RISK SLIDE
           ============================================ */
        .slide-risk {
          background: linear-gradient(135deg, #1E1E2E 0%, #2D2D44 100%);
        }

        .slide-risk .slide-label {
          color: #FF6B4A;
        }

        .slide-risk .headline {
          color: white;
        }

        .slide-risk .shape-shield {
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, #FF6B4A 0%, #FF8A6B 100%);
          top: 5%;
          right: -50px;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          border-radius: 0;
        }

        .slide-risk .shape-wave {
          width: 120%;
          height: 200px;
          background: linear-gradient(90deg, #0066FF 0%, #00BFFF 100%);
          bottom: 0;
          left: -10%;
          border-radius: 100% 100% 0 0;
          opacity: 0.3;
        }

        .slide-risk .shape-particle-1,
        .slide-risk .shape-particle-2,
        .slide-risk .shape-particle-3 {
          width: 20px;
          height: 20px;
          background: #FF6B4A;
        }

        .slide-risk .shape-particle-1 { top: 20%; left: 10%; }
        .slide-risk .shape-particle-2 { top: 40%; left: 5%; }
        .slide-risk .shape-particle-3 { top: 15%; right: 20%; }

        .slide-risk.active .shape-shield {
          animation: slideInRight 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards, float 6s ease-in-out 1s infinite;
        }

        .slide-risk.active .shape-wave {
          animation: slideInBottom 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s forwards, waveMove 4s ease-in-out 1.4s infinite;
        }

        .slide-risk.active .shape-particle-1 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards, float 3s ease-in-out 1.1s infinite;
        }

        .slide-risk.active .shape-particle-2 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.7s forwards, float 4s ease-in-out 1.2s infinite;
        }

        .slide-risk.active .shape-particle-3 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.8s forwards, float 3.5s ease-in-out 1.3s infinite;
        }

        .hero-stat {
          margin-bottom: 2rem;
        }

        .reduction-circle {
          width: 160px;
          height: 160px;
          border-radius: 50%;
          background: linear-gradient(135deg, #10B981 0%, #34D399 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
          box-shadow: 0 0 60px rgba(16,185,129,0.4);
        }

        .slide-risk.active .reduction-circle {
          animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s forwards, pulse 3s ease-in-out 0.9s infinite;
        }

        .reduction-circle .animated-number {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 3rem;
          font-weight: 700;
          color: white;
        }

        .hero-label {
          color: rgba(255,255,255,0.8);
          font-size: 1rem;
        }

        .stat-row {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .stat-block {
          background: rgba(255,255,255,0.1);
          padding: 1rem;
          border-radius: 12px;
          min-width: 90px;
          opacity: 0;
          transform: translateY(20px);
        }

        .slide-risk.active .stat-block {
          animation: slideUp 0.5s ease-out forwards;
        }

        .stat-block.highlight {
          background: #0066FF;
        }

        .stat-block .stat-num {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          display: block;
        }

        .stat-block .stat-text {
          font-size: 0.7rem;
          color: rgba(255,255,255,0.7);
        }

        .outcome-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.1);
          padding: 0.75rem 1.25rem;
          border-radius: 100px;
          color: white;
          font-size: 0.875rem;
        }

        .outcome-badge.purple {
          background: rgba(139,92,246,0.3);
        }

        .outcome-badge.teal {
          background: rgba(20,184,166,0.3);
        }

        .badge-icon {
          font-size: 1.25rem;
        }

        /* ============================================
           COMPLIANCE SLIDE
           ============================================ */
        .slide-compliance {
          background: linear-gradient(180deg, #F0FDF4 0%, #DCFCE7 100%);
        }

        .slide-compliance .shape-check {
          width: 150px;
          height: 150px;
          background: #10B981;
          top: 5%;
          left: -30px;
        }

        .slide-compliance .shape-glow {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%);
          bottom: 10%;
          right: -100px;
        }

        .slide-compliance .shape-ring-sm {
          width: 80px;
          height: 80px;
          border: 10px solid #10B981;
          background: transparent;
          top: 30%;
          right: 5%;
          opacity: 0.4;
        }

        .slide-compliance.active .shape-check {
          animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards, float 5s ease-in-out 1s infinite;
        }

        .slide-compliance.active .shape-glow {
          animation: popIn 1s ease-out 0.4s forwards, pulse 4s ease-in-out 1.4s infinite;
        }

        .slide-compliance.active .shape-ring-sm {
          animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards, spin 15s linear 1.2s infinite;
        }

        .slide-compliance .slide-label {
          color: #10B981;
        }

        .frameworks-display {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .framework-badge {
          background: white;
          color: #10B981;
          padding: 0.5rem 1rem;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 600;
          border: 2px solid #10B981;
          opacity: 0;
          transform: scale(0);
        }

        .slide-compliance.active .framework-badge {
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .compliance-stats {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .comp-stat {
          background: white;
          padding: 1.25rem;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          opacity: 0;
          transform: translateX(-30px);
        }

        .slide-compliance.active .comp-stat {
          animation: slideInLeft 0.5s ease-out forwards;
        }

        .comp-stat.featured {
          background: #10B981;
          color: white;
        }

        .comp-num {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          color: #10B981;
        }

        .comp-stat.featured .comp-num {
          color: white;
        }

        .comp-label {
          font-size: 0.875rem;
          color: #4A5568;
          text-align: right;
        }

        .comp-stat.featured .comp-label {
          color: rgba(255,255,255,0.9);
        }

        /* ============================================
           AUDIT SLIDE
           ============================================ */
        .slide-audit {
          background: linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%);
        }

        .slide-audit .slide-label {
          color: #E9D5FF;
        }

        .slide-audit .headline {
          color: white;
        }

        .slide-audit .shape-clock {
          width: 180px;
          height: 180px;
          border: 20px solid rgba(255,255,255,0.2);
          background: transparent;
          top: 5%;
          right: -50px;
        }

        .slide-audit .shape-arc {
          width: 300px;
          height: 150px;
          background: rgba(255,255,255,0.1);
          bottom: 10%;
          left: -100px;
          border-radius: 300px 300px 0 0;
        }

        .slide-audit .shape-sparkle-1,
        .slide-audit .shape-sparkle-2 {
          width: 15px;
          height: 15px;
          background: #FBBF24;
        }

        .slide-audit .shape-sparkle-1 { top: 25%; left: 15%; }
        .slide-audit .shape-sparkle-2 { bottom: 30%; right: 10%; }

        .slide-audit.active .shape-clock {
          animation: slideInRight 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards, spin 20s linear 1s infinite;
        }

        .slide-audit.active .shape-arc {
          animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s forwards;
        }

        .slide-audit.active .shape-sparkle-1 {
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards, shimmer 2s ease-in-out 1s infinite;
        }

        .slide-audit.active .shape-sparkle-2 {
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.8s forwards, shimmer 2.5s ease-in-out 1.3s infinite;
        }

        .time-saved {
          margin-bottom: 2rem;
        }

        .time-circle {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
        }

        .time-circle .animated-number {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2.5rem;
          font-weight: 700;
          color: #7C3AED;
        }

        .time-label {
          color: rgba(255,255,255,0.9);
          font-size: 1rem;
        }

        .audit-stats {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 1.5rem;
        }

        .audit-stat {
          opacity: 0;
          transform: translateY(20px);
        }

        .slide-audit.active .audit-stat {
          animation: slideUp 0.5s ease-out forwards;
        }

        .audit-stat .num {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2.5rem;
          font-weight: 700;
          color: white;
          display: block;
        }

        .audit-stat .label {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.7);
        }

        /* ============================================
           ARTEFACTS SLIDE
           ============================================ */
        .slide-artefacts {
          background: linear-gradient(180deg, #FFF7ED 0%, #FFEDD5 100%);
        }

        .slide-artefacts .slide-label {
          color: #F97316;
        }

        .slide-artefacts .shape-folder {
          width: 200px;
          height: 150px;
          background: #F97316;
          top: 10%;
          right: -80px;
          border-radius: 10px 50px 10px 10px;
          opacity: 0.5;
        }

        .slide-artefacts .shape-stack {
          width: 100px;
          height: 100px;
          background: #FDBA74;
          bottom: 15%;
          left: -20px;
          border-radius: 16px;
        }

        .slide-artefacts .shape-doc-1,
        .slide-artefacts .shape-doc-2 {
          width: 40px;
          height: 50px;
          background: white;
          border-radius: 8px;
          border: 3px solid #F97316;
        }

        .slide-artefacts .shape-doc-1 { top: 35%; left: 8%; transform: rotate(-10deg); }
        .slide-artefacts .shape-doc-2 { bottom: 35%; right: 5%; transform: rotate(15deg); }

        .slide-artefacts.active .shape-folder {
          animation: slideInRight 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards, float 6s ease-in-out 1s infinite;
        }

        .slide-artefacts.active .shape-stack {
          animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s forwards, float 5s ease-in-out 1.1s infinite;
        }

        .slide-artefacts.active .shape-doc-1 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s forwards, float 4s ease-in-out 1s infinite;
        }

        .slide-artefacts.active .shape-doc-2 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards, float 4.5s ease-in-out 1.1s infinite;
        }

        .artefact-display {
          margin-bottom: 2rem;
        }

        .artefact-number {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 5rem;
          font-weight: 700;
          color: #F97316;
          line-height: 1;
        }

        .artefact-label {
          font-size: 1rem;
          color: #78716C;
        }

        .feature-list {
          text-align: left;
          background: white;
          padding: 1.5rem;
          border-radius: 16px;
        }

        .feature {
          padding: 0.75rem 0;
          border-bottom: 1px solid #F3F4F6;
          color: #44403C;
          font-size: 0.9375rem;
          opacity: 0;
          transform: translateX(-20px);
        }

        .slide-artefacts.active .feature {
          animation: slideInLeft 0.4s ease-out forwards;
        }

        .feature:last-child {
          border-bottom: none;
        }

        /* ============================================
           DSPM SLIDE
           ============================================ */
        .slide-dspm {
          background: linear-gradient(135deg, #0E7490 0%, #155E75 100%);
        }

        .slide-dspm .slide-label {
          color: #A5F3FC;
        }

        .slide-dspm .headline {
          color: white;
        }

        .slide-dspm .shape-eye {
          width: 200px;
          height: 100px;
          background: rgba(255,255,255,0.2);
          top: 10%;
          left: -50px;
          border-radius: 100px / 50px;
        }

        .slide-dspm .shape-pulse {
          width: 250px;
          height: 250px;
          border: 3px solid rgba(255,255,255,0.2);
          background: transparent;
          bottom: 5%;
          right: -100px;
        }

        .slide-dspm .shape-pulse-2 {
          width: 180px;
          height: 180px;
          border: 2px solid rgba(255,255,255,0.15);
          background: transparent;
          bottom: 12%;
          right: -65px;
        }

        .slide-dspm .shape-data-1,
        .slide-dspm .shape-data-2 {
          width: 30px;
          height: 30px;
          background: #06B6D4;
        }

        .slide-dspm .shape-data-1 { top: 30%; right: 10%; }
        .slide-dspm .shape-data-2 { bottom: 25%; left: 10%; }

        .slide-dspm.active .shape-eye {
          animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards;
        }

        .slide-dspm.active .shape-pulse {
          animation: popIn 0.8s ease-out 0.3s forwards, pulse 3s ease-in-out 1.1s infinite;
        }

        .slide-dspm.active .shape-pulse-2 {
          animation: popIn 0.8s ease-out 0.5s forwards, pulse 3s ease-in-out 1.3s infinite reverse;
        }

        .slide-dspm.active .shape-data-1 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards, float 4s ease-in-out 1.1s infinite;
        }

        .slide-dspm.active .shape-data-2 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.7s forwards, float 5s ease-in-out 1.2s infinite;
        }

        .dspm-stats {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .dspm-stat {
          background: rgba(255,255,255,0.1);
          padding: 1.5rem;
          border-radius: 16px;
          opacity: 0;
          transform: translateY(20px);
        }

        .slide-dspm.active .dspm-stat {
          animation: slideUp 0.5s ease-out forwards;
        }

        .dspm-stat.highlight {
          background: #06B6D4;
        }

        .dspm-num {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2.5rem;
          font-weight: 700;
          color: white;
          display: block;
        }

        .dspm-label {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.8);
        }

        /* ============================================
           GOVERNANCE SLIDE
           ============================================ */
        .slide-governance {
          background: linear-gradient(180deg, #ECFDF5 0%, #D1FAE5 100%);
        }

        .slide-governance .slide-label {
          color: #14B8A6;
        }

        .slide-governance .shape-flow {
          width: 300px;
          height: 100px;
          background: linear-gradient(90deg, #14B8A6, #5EEAD4);
          top: 15%;
          right: -150px;
          border-radius: 100px;
          opacity: 0.4;
        }

        .slide-governance .shape-connect {
          width: 80px;
          height: 80px;
          background: #14B8A6;
          bottom: 20%;
          left: 5%;
          opacity: 0.6;
        }

        .slide-governance .shape-node-1,
        .slide-governance .shape-node-2,
        .slide-governance .shape-node-3 {
          width: 25px;
          height: 25px;
          background: #14B8A6;
          opacity: 0.8;
        }

        .slide-governance .shape-node-1 { top: 25%; left: 15%; }
        .slide-governance .shape-node-2 { top: 40%; right: 8%; }
        .slide-governance .shape-node-3 { bottom: 35%; left: 8%; }

        .slide-governance.active .shape-flow {
          animation: slideInRight 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards;
        }

        .slide-governance.active .shape-connect {
          animation: slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s forwards, float 5s ease-in-out 1.1s infinite;
        }

        .slide-governance.active .shape-node-1 {
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s forwards, shimmer 3s ease-in-out 0.9s infinite;
        }

        .slide-governance.active .shape-node-2 {
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards, shimmer 3s ease-in-out 1.1s infinite;
        }

        .slide-governance.active .shape-node-3 {
          animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.7s forwards, shimmer 3s ease-in-out 1.3s infinite;
        }

        .workflow-stat {
          margin-bottom: 2rem;
        }

        .workflow-stat .animated-number {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 5rem;
          font-weight: 700;
          color: #14B8A6;
          display: block;
        }

        .workflow-label {
          font-size: 1rem;
          color: #5B7770;
        }

        .governance-features {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .gov-feature {
          background: white;
          padding: 1rem 1.25rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.9375rem;
          color: #2D3748;
          opacity: 0;
          transform: translateX(-20px);
        }

        .slide-governance.active .gov-feature {
          animation: slideInLeft 0.4s ease-out forwards;
        }

        .gov-icon {
          font-size: 1.25rem;
        }

        /* ============================================
           OUTLOOK SLIDE
           ============================================ */
        .slide-outlook {
          background: linear-gradient(180deg, #1E293B 0%, #0F172A 100%);
        }

        .slide-outlook .slide-label {
          color: #60A5FA;
        }

        .slide-outlook .headline {
          color: white;
        }

        .slide-outlook .shape-horizon {
          width: 100%;
          height: 200px;
          background: linear-gradient(180deg, transparent 0%, rgba(96,165,250,0.2) 100%);
          bottom: 0;
          left: 0;
          border-radius: 0;
        }

        .slide-outlook .shape-sun {
          width: 150px;
          height: 150px;
          background: linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%);
          bottom: 100px;
          left: 50%;
          transform: translateX(-50%);
          box-shadow: 0 0 100px rgba(251,191,36,0.5);
        }

        .slide-outlook .shape-ray-1,
        .slide-outlook .shape-ray-2,
        .slide-outlook .shape-ray-3 {
          width: 4px;
          height: 60px;
          background: linear-gradient(180deg, #FBBF24, transparent);
          border-radius: 4px;
        }

        .slide-outlook .shape-ray-1 { bottom: 250px; left: calc(50% - 60px); transform: rotate(-30deg); }
        .slide-outlook .shape-ray-2 { bottom: 260px; left: 50%; transform: translateX(-50%); }
        .slide-outlook .shape-ray-3 { bottom: 250px; right: calc(50% - 60px); transform: rotate(30deg); }

        .slide-outlook.active .shape-horizon {
          animation: slideInBottom 1s ease-out 0.2s forwards;
        }

        .slide-outlook.active .shape-sun {
          animation: slideInBottom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s forwards, pulse 4s ease-in-out 1.2s infinite;
        }

        .slide-outlook.active .shape-ray-1 {
          animation: slideInBottom 0.6s ease-out 0.6s forwards, shimmer 2s ease-in-out 1.2s infinite;
        }

        .slide-outlook.active .shape-ray-2 {
          animation: slideInBottom 0.6s ease-out 0.7s forwards, shimmer 2s ease-in-out 1.4s infinite;
        }

        .slide-outlook.active .shape-ray-3 {
          animation: slideInBottom 0.6s ease-out 0.8s forwards, shimmer 2s ease-in-out 1.6s infinite;
        }

        .outlook-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          position: relative;
          z-index: 10;
        }

        .outlook-item {
          background: rgba(255,255,255,0.1);
          padding: 1rem 1.25rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: white;
          font-size: 0.9375rem;
          backdrop-filter: blur(10px);
          opacity: 0;
          transform: translateX(-30px);
        }

        .slide-outlook.active .outlook-item {
          animation: slideInLeft 0.5s ease-out forwards;
        }

        .outlook-icon {
          font-size: 1.25rem;
        }

        /* ============================================
           THANK YOU SLIDE
           ============================================ */
        .slide-thankyou {
          background: linear-gradient(135deg, #0066FF 0%, #0052CC 100%);
        }

        .slide-thankyou .shape-confetti-1,
        .slide-thankyou .shape-confetti-2,
        .slide-thankyou .shape-confetti-3,
        .slide-thankyou .shape-confetti-4,
        .slide-thankyou .shape-confetti-5,
        .slide-thankyou .shape-confetti-6 {
          border-radius: 50%;
        }

        .slide-thankyou .shape-confetti-1 {
          width: 60px;
          height: 60px;
          background: #FF6B4A;
          top: 10%;
          left: 10%;
        }

        .slide-thankyou .shape-confetti-2 {
          width: 40px;
          height: 40px;
          background: #FBBF24;
          top: 20%;
          right: 15%;
        }

        .slide-thankyou .shape-confetti-3 {
          width: 50px;
          height: 50px;
          background: #10B981;
          bottom: 25%;
          left: 5%;
        }

        .slide-thankyou .shape-confetti-4 {
          width: 30px;
          height: 30px;
          background: #E879F9;
          top: 35%;
          left: 5%;
        }

        .slide-thankyou .shape-confetti-5 {
          width: 25px;
          height: 25px;
          background: #22D3EE;
          bottom: 40%;
          right: 8%;
        }

        .slide-thankyou .shape-confetti-6 {
          width: 35px;
          height: 35px;
          background: #A3E635;
          bottom: 15%;
          right: 15%;
        }

        .slide-thankyou.active .shape-confetti-1 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards, float 6s ease-in-out 0.7s infinite;
        }

        .slide-thankyou.active .shape-confetti-2 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s forwards, float 5s ease-in-out 0.8s infinite;
        }

        .slide-thankyou.active .shape-confetti-3 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s forwards, float 7s ease-in-out 0.9s infinite;
        }

        .slide-thankyou.active .shape-confetti-4 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s forwards, float 4s ease-in-out 1s infinite;
        }

        .slide-thankyou.active .shape-confetti-5 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s forwards, float 5.5s ease-in-out 1.1s infinite;
        }

        .slide-thankyou.active .shape-confetti-6 {
          animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.7s forwards, float 6.5s ease-in-out 1.2s infinite;
        }

        .logo-mark {
          width: 80px;
          height: 80px;
          margin: 0 auto 1.5rem;
          color: white;
        }

        .logo-mark svg {
          width: 100%;
          height: 100%;
        }

        .slide-thankyou .headline {
          color: white;
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }

        .thank-message {
          font-size: 1.125rem;
          color: rgba(255,255,255,0.9);
          margin-bottom: 2rem;
        }

        .year-transition {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .past, .future {
          padding: 0.75rem 1.25rem;
          border-radius: 100px;
          font-size: 0.875rem;
        }

        .past {
          background: rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.8);
        }

        .future {
          background: rgba(255,255,255,0.2);
          color: white;
          font-weight: 600;
        }

        .share-btn {
          background: white;
          color: #0066FF;
          border: none;
          padding: 1rem 2rem;
          border-radius: 100px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .share-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        }

        /* ============================================
           PROGRESS INDICATOR
           ============================================ */
        .progress-indicator {
          position: fixed;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          z-index: 100;
        }

        .progress-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          transition: all 0.3s;
        }

        .progress-dot.active {
          background: white;
          transform: scale(1.5);
        }

        .progress-dot.completed {
          background: rgba(255,255,255,0.6);
        }
      `}</style>

      <div className="wrapped-container" ref={containerRef}>
        {slides.map((slide, index) => (
          <div key={slide.id}>{renderSlide(slide, index)}</div>
        ))}
      </div>
      <ProgressIndicator current={currentSlide} total={slides.length} />
    </>
  );
}
