import React, { useState, useEffect, useRef } from "react";

// Sample data - replace with actual user data
const sampleData = {
  organizationName: "Your_company_name",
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
    frameworksUsed: ["ISO 27001", "NDPA", "CBN"],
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
      <p className="intro-heading">Your Cybervergent</p>
      <div className="year-display">
        <span className="year-20">20</span>
        <span className="year-25">25</span>
      </div>
      <p className="wrapped-text">Wrapped</p>
      <p className="tagline">
        A Year of Stronger Posture, Smarter Decisions,
        <br />
        and Continuous Confidence
      </p>
    </div>
    <div className="scroll-indicator">
      <span>Scroll to explore</span>
      <div className="scroll-arrow"></div>
    </div>
  </div>
);

const IntroMessageSlide = ({ data, isActive }) => (
  <div className={`slide slide-intro-message ${isActive ? "active" : ""}`}>
    <div className="floating-shapes">
      <div className="shape shape-circle-1"></div>
      <div className="shape shape-circle-2"></div>
    </div>
    <div className="content">
      <h2 className="greeting">Hello {data.organizationName},</h2>
      <p className="intro-text">
        As 2025 comes to a close, here's a snapshot of how you used Cybervergent to strengthen your risk, compliance,
        governance, and data security posture.
      </p>
      <div className="highlight-box">
        <p>This year wasn't just about meeting requirements.</p>
        <p className="emphasis">It was about operationalizing trust across your enterprise.</p>
      </div>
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
      <p className="slide-label">Your Platform Usage in 2025</p>
      <div className="stats-list">
        <div className="stat-line" style={{ animationDelay: "0.1s" }}>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.minutesOnPlatform} isVisible={isActive} />
          </span>
          <span className="stat-text">minutes on the platform</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.2s" }}>
          <span className="stat-text">You created</span>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.standardsCreated} isVisible={isActive} />
          </span>
          <span className="stat-text">standards/frameworks</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.3s" }}>
          <span className="stat-text">You created</span>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.governanceWorkflows} isVisible={isActive} />
          </span>
          <span className="stat-text">governance workflows</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.4s" }}>
          <span className="stat-text">Connected</span>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.assetsConnected} isVisible={isActive} />
          </span>
          <span className="stat-text">assets</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.5s" }}>
          <span className="stat-text">Conducted</span>
          <span className="stat-value">
            <AnimatedNumber value={data.platformUsage.riskAssessments} isVisible={isActive} />
          </span>
          <span className="stat-text">risk assessments</span>
        </div>
      </div>
      <div className="insight-card">
        <p className="insight-label">What this means:</p>
        <p>
          Your teams consistently engaged with Cybervergent as a day-to-day posture management system, not a one-off
          audit tool.
        </p>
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
      <h2 className="slide-title">Your Impact</h2>
      <p className="section-intro">In 2025, you:</p>
      <div className="stats-list dark">
        <div className="stat-line" style={{ animationDelay: "0.1s" }}>
          <span className="stat-text">Assessed</span>
          <span className="stat-value">
            <AnimatedNumber value={data.riskPosture.totalRisksAssessed} isVisible={isActive} />
          </span>
          <span className="stat-text">
            risks across enterprise, operational, cyber, compliance, and third-party domains
          </span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.2s" }}>
          <span className="stat-text">Closed or mitigated</span>
          <span className="stat-value">
            <AnimatedNumber value={data.riskPosture.risksClosed} isVisible={isActive} />
          </span>
          <span className="stat-text">risks</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.3s" }}>
          <span className="stat-text">Tracked</span>
          <span className="stat-value">
            <AnimatedNumber value={data.riskPosture.activeKRIs} isVisible={isActive} />
          </span>
          <span className="stat-text">Key Risk Indicators in real time</span>
        </div>
        <div className="stat-line highlight" style={{ animationDelay: "0.4s" }}>
          <span className="stat-text">Reduced high-severity risk exposure by</span>
          <span className="stat-value">
            <AnimatedNumber value={data.riskPosture.riskReductionPercent} suffix="%" isVisible={isActive} />
          </span>
        </div>
      </div>
      <div className="outcome-card">
        <p className="outcome-label">Outcome:</p>
        <p>Faster identification, smarter prioritization, and earlier mitigation of critical risks.</p>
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
      <h2 className="slide-title">Always Audit-Ready</h2>
      <p className="section-intro">This year, your organization:</p>
      <div className="stats-list">
        <div className="stat-line" style={{ animationDelay: "0.1s" }}>
          <span className="stat-text">Mapped</span>
          <span className="stat-value">
            <AnimatedNumber value={data.compliance.controlsMapped} isVisible={isActive} />
          </span>
          <span className="stat-text">controls across standards and frameworks</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.2s" }}>
          <span className="stat-text">Automated evidence collection for</span>
          <span className="stat-value">
            <AnimatedNumber value={data.compliance.evidenceItems} isVisible={isActive} />
          </span>
          <span className="stat-text">artefacts</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.3s" }}>
          <span className="stat-text">Identified and remediated</span>
          <span className="stat-value">
            <AnimatedNumber value={data.compliance.complianceGapsClosed} isVisible={isActive} />
          </span>
          <span className="stat-text">compliance gaps</span>
        </div>
        <div className="stat-line frameworks" style={{ animationDelay: "0.4s" }}>
          <span className="stat-text">Maintained continuous alignment with</span>
          <div className="framework-badges">
            {data.compliance.frameworksUsed.map((fw, i) => (
              <span key={i} className="framework-badge">
                {fw}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="outcome-card green">
        <p className="outcome-label">Outcome:</p>
        <p>Compliance moved from periodic effort to continuous assurance.</p>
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
      <h2 className="slide-title">Less Stress, More Confidence</h2>
      <p className="section-intro">In 2025, you:</p>
      <div className="stats-list dark">
        <div className="stat-line" style={{ animationDelay: "0.1s" }}>
          <span className="stat-text">Planned and executed</span>
          <span className="stat-value">
            <AnimatedNumber value={data.audit.numberOfAudits} isVisible={isActive} />
          </span>
          <span className="stat-text">internal and/or external audits</span>
        </div>
        <div className="stat-line highlight" style={{ animationDelay: "0.2s" }}>
          <span className="stat-text">Reduced audit preparation time by</span>
          <span className="stat-value">
            <AnimatedNumber value={data.audit.auditTimeReductionPercent} suffix="%" isVisible={isActive} />
          </span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.3s" }}>
          <span className="stat-text">Closed</span>
          <span className="stat-value">
            <AnimatedNumber value={data.audit.auditFindingsClosed} isVisible={isActive} />
          </span>
          <span className="stat-text">audit findings with tracked remediation</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.4s" }}>
          <span className="stat-text">Shared audit results seamlessly across teams and leadership</span>
        </div>
      </div>
      <div className="outcome-card purple">
        <p className="outcome-label">Outcome:</p>
        <p>Audits became predictable, transparent, and easier to pass.</p>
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
      <h2 className="slide-title">One Source of Truth</h2>
      <p className="section-intro">This year, Cybervergent helped you:</p>
      <div className="stats-list">
        <div className="stat-line" style={{ animationDelay: "0.1s" }}>
          <span className="stat-text">Centralize</span>
          <span className="stat-value">
            <AnimatedNumber value={data.artefacts.totalArtefacts} isVisible={isActive} />
          </span>
          <span className="stat-text">policies, procedures, and evidences</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.2s" }}>
          <span className="stat-text">Maintain version-controlled artefacts with full audit trails</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.3s" }}>
          <span className="stat-text">Enforce approvals before artefacts were used in assessments</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.4s" }}>
          <span className="stat-text">Eliminate duplicate, outdated, or missing documentation</span>
        </div>
      </div>
      <div className="outcome-card orange">
        <p className="outcome-label">Outcome:</p>
        <p>A well-organized, transparent artefact repository serving as your single source of truth.</p>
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
      <p className="slide-label">Data Security Posture Management (DSPM)</p>
      <p className="section-intro">In 2025, you gained:</p>
      <div className="stats-list dark">
        <div className="stat-line" style={{ animationDelay: "0.1s" }}>
          <span className="stat-text">Visibility into</span>
          <span className="stat-value">
            <AnimatedNumber value={data.dspm.dataResourcesMonitored} isVisible={isActive} />
          </span>
          <span className="stat-text">data repositories</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.2s" }}>
          <span className="stat-text">Continuous discovery and classification of sensitive data</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.3s" }}>
          <span className="stat-text">Identification of</span>
          <span className="stat-value">
            <AnimatedNumber value={data.dspm.dataRisksIdentified} isVisible={isActive} />
          </span>
          <span className="stat-text">data security and privacy risks</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.4s" }}>
          <span className="stat-text">Faster remediation of misconfigurations and exposure points</span>
        </div>
      </div>
      <div className="outcome-card cyan">
        <p className="outcome-label">Outcome:</p>
        <p>Fewer data blind spots and stronger privacy-by-design enforcement.</p>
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
      <h2 className="slide-title">From Policy to Execution</h2>
      <p className="section-intro">This year, you:</p>
      <div className="stats-list">
        <div className="stat-line" style={{ animationDelay: "0.1s" }}>
          <span className="stat-text">Automated</span>
          <span className="stat-value">
            <AnimatedNumber value={data.governance.governanceWorkflows} isVisible={isActive} />
          </span>
          <span className="stat-text">approval and review workflows</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.2s" }}>
          <span className="stat-text">Tracked ownership for risks, controls, audits, and remediation</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.3s" }}>
          <span className="stat-text">Improved collaboration across Risk, IT, Compliance, and Operations</span>
        </div>
        <div className="stat-line" style={{ animationDelay: "0.4s" }}>
          <span className="stat-text">Provided leadership with real-time posture visibility</span>
        </div>
      </div>
      <div className="outcome-card teal">
        <p className="outcome-label">Outcome:</p>
        <p>Governance that works in practice, not just on paper.</p>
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
      <p className="slide-label">What This Means for You</p>
      <h2 className="slide-title">Going Into 2026</h2>
      <p className="section-intro">Because of how you used Cybervergent in 2025, you are entering 2026 with:</p>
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
          <span>Faster time-to-value from audits and assessments</span>
        </div>
        <div className="outlook-item" style={{ animationDelay: "0.4s" }}>
          <span className="outlook-icon">🏗️</span>
          <span>Stronger enterprise resilience</span>
        </div>
        <div className="outlook-item" style={{ animationDelay: "0.5s" }}>
          <span className="outlook-icon">✨</span>
          <span>Demonstrable trust posture across risk, compliance, and data security</span>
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
      <h2 className="thank-title">
        Thank You for Building Trust
        <br />
        With Cybervergent
      </h2>
      <div className="year-transition">
        <span className="past">2025 was about adoption and operationalization.</span>
        <span className="future">2026 will be about intelligence, prediction, and scale.</span>
      </div>
      <p className="closing-message">Thank you for making Cybervergent your platform of trust.</p>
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

// Update slides array to include intro message
const allSlides = [
  { id: "intro", type: "intro" },
  { id: "intro-message", type: "intro-message" },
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
      if (newSlide !== currentSlide && newSlide >= 0 && newSlide < allSlides.length) {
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
      case "intro-message":
        return <IntroMessageSlide data={data} isActive={isActive} />;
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
          max-width: 520px;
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
        .slide.active .content > *:nth-child(7) { animation-delay: 0.7s; }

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

        .intro-heading {
          font-size: 1.25rem;
          color: rgba(255,255,255,0.9);
          margin-bottom: 0.5rem;
        }

        .year-display {
          margin: 0.5rem 0;
        }

        .year-20, .year-25 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 7rem;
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

        .wrapped-text {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 1rem;
        }

        .tagline {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.5;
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
           INTRO MESSAGE SLIDE
           ============================================ */
        .slide-intro-message {
          background: linear-gradient(180deg, #0052CC 0%, #003D99 100%);
        }

        .slide-intro-message .shape-circle-1 {
          width: 200px;
          height: 200px;
          background: rgba(255,255,255,0.1);
          top: 10%;
          right: -80px;
        }

        .slide-intro-message .shape-circle-2 {
          width: 150px;
          height: 150px;
          background: rgba(255,107,74,0.3);
          bottom: 15%;
          left: -50px;
        }

        .slide-intro-message.active .shape-circle-1 {
          animation: slideInRight 0.8s ease-out 0.2s forwards, float 6s ease-in-out 1s infinite;
        }

        .slide-intro-message.active .shape-circle-2 {
          animation: slideInLeft 0.8s ease-out 0.4s forwards, float 5s ease-in-out 1.2s infinite;
        }

        .greeting {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2rem;
          color: white;
          margin-bottom: 1.5rem;
        }

        .intro-text {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.9);
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .highlight-box {
          background: rgba(255,255,255,0.1);
          border-radius: 16px;
          padding: 1.5rem;
          border-left: 4px solid #FF6B4A;
        }

        .highlight-box p {
          color: rgba(255,255,255,0.9);
          font-size: 1rem;
          line-height: 1.5;
        }

        .highlight-box .emphasis {
          color: white;
          font-weight: 600;
          font-size: 1.1rem;
          margin-top: 0.5rem;
        }

        /* ============================================
           COMMON SLIDE ELEMENTS
           ============================================ */
        .slide-label {
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #0066FF;
          margin-bottom: 0.75rem;
        }

        .slide-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          color: #0a0f1a;
          line-height: 1.2;
          margin-bottom: 1rem;
        }

        .section-intro {
          font-size: 1rem;
          color: #4A5568;
          margin-bottom: 1.25rem;
        }

        .stats-list {
          text-align: left;
          margin-bottom: 1.5rem;
        }

        .stat-line {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0.35rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.08);
          opacity: 0;
          transform: translateX(-20px);
        }

        .slide.active .stat-line {
          animation: slideInLeft 0.5s ease-out forwards;
        }

        .stat-line:last-child {
          border-bottom: none;
        }

        .stat-line.highlight {
          background: linear-gradient(90deg, rgba(0,102,255,0.1) 0%, transparent 100%);
          padding: 0.75rem;
          border-radius: 8px;
          margin: 0.5rem 0;
          border-bottom: none;
        }

        .stat-line.frameworks {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .stat-value {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #0066FF;
        }

        .stat-text {
          font-size: 0.95rem;
          color: #4A5568;
        }

        .stats-list.dark .stat-text {
          color: rgba(255,255,255,0.8);
        }

        .stats-list.dark .stat-value {
          color: #60A5FA;
        }

        .stats-list.dark .stat-line {
          border-bottom-color: rgba(255,255,255,0.1);
        }

        .stats-list.dark .stat-line.highlight {
          background: linear-gradient(90deg, rgba(96,165,250,0.2) 0%, transparent 100%);
        }

        .framework-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .framework-badge {
          background: white;
          color: #10B981;
          padding: 0.4rem 0.8rem;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 600;
          border: 2px solid #10B981;
        }

        .outcome-card {
          background: white;
          padding: 1.25rem;
          border-radius: 16px;
          border-left: 4px solid #0066FF;
          text-align: left;
        }

        .outcome-card p {
          font-size: 0.95rem;
          color: #2D3748;
          line-height: 1.5;
        }

        .outcome-label {
          font-weight: 600;
          color: #0066FF;
          margin-bottom: 0.25rem;
        }

        .outcome-card.green {
          border-left-color: #10B981;
        }

        .outcome-card.green .outcome-label {
          color: #10B981;
        }

        .outcome-card.purple {
          border-left-color: #8B5CF6;
        }

        .outcome-card.purple .outcome-label {
          color: #8B5CF6;
        }

        .outcome-card.orange {
          border-left-color: #F97316;
        }

        .outcome-card.orange .outcome-label {
          color: #F97316;
        }

        .outcome-card.cyan {
          border-left-color: #06B6D4;
        }

        .outcome-card.cyan .outcome-label {
          color: #06B6D4;
        }

        .outcome-card.teal {
          border-left-color: #14B8A6;
        }

        .outcome-card.teal .outcome-label {
          color: #14B8A6;
        }

        .insight-card {
          background: white;
          padding: 1.25rem;
          border-radius: 16px;
          border-left: 4px solid #0066FF;
          text-align: left;
        }

        .insight-card p {
          font-size: 0.95rem;
          color: #2D3748;
          line-height: 1.5;
        }

        .insight-label {
          font-weight: 600;
          color: #0066FF;
          margin-bottom: 0.25rem;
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

        /* ============================================
           RISK SLIDE
           ============================================ */
        .slide-risk {
          background: linear-gradient(135deg, #1E1E2E 0%, #2D2D44 100%);
        }

        .slide-risk .slide-label {
          color: #FF6B4A;
        }

        .slide-risk .slide-title {
          color: white;
        }

        .slide-risk .section-intro {
          color: rgba(255,255,255,0.8);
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

        .slide-risk .outcome-card {
          background: rgba(255,255,255,0.1);
          border-left-color: #10B981;
        }

        .slide-risk .outcome-card p {
          color: rgba(255,255,255,0.9);
        }

        .slide-risk .outcome-card .outcome-label {
          color: #10B981;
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

        /* ============================================
           AUDIT SLIDE
           ============================================ */
        .slide-audit {
          background: linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%);
        }

        .slide-audit .slide-label {
          color: #E9D5FF;
        }

        .slide-audit .slide-title {
          color: white;
        }

        .slide-audit .section-intro {
          color: rgba(255,255,255,0.8);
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

        .slide-audit .outcome-card {
          background: rgba(255,255,255,0.1);
          border-left-color: #FBBF24;
        }

        .slide-audit .outcome-card p {
          color: rgba(255,255,255,0.9);
        }

        .slide-audit .outcome-card .outcome-label {
          color: #FBBF24;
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

        /* ============================================
           DSPM SLIDE
           ============================================ */
        .slide-dspm {
          background: linear-gradient(135deg, #0E7490 0%, #155E75 100%);
        }

        .slide-dspm .slide-label {
          color: #A5F3FC;
        }

        .slide-dspm .slide-title {
          color: white;
        }

        .slide-dspm .section-intro {
          color: rgba(255,255,255,0.8);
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

        .slide-dspm .outcome-card {
          background: rgba(255,255,255,0.1);
          border-left-color: #22D3EE;
        }

        .slide-dspm .outcome-card p {
          color: rgba(255,255,255,0.9);
        }

        .slide-dspm .outcome-card .outcome-label {
          color: #22D3EE;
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

        /* ============================================
           OUTLOOK SLIDE
           ============================================ */
        .slide-outlook {
          background: linear-gradient(180deg, #1E293B 0%, #0F172A 100%);
        }

        .slide-outlook .slide-label {
          color: #60A5FA;
        }

        .slide-outlook .slide-title {
          color: white;
        }

        .slide-outlook .section-intro {
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.5rem;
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
          bottom: 80px;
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

        .slide-outlook .shape-ray-1 { bottom: 230px; left: calc(50% - 60px); transform: rotate(-30deg); }
        .slide-outlook .shape-ray-2 { bottom: 240px; left: 50%; transform: translateX(-50%); }
        .slide-outlook .shape-ray-3 { bottom: 230px; right: calc(50% - 60px); transform: rotate(30deg); }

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
          text-align: left;
        }

        .outlook-item {
          background: rgba(255,255,255,0.1);
          padding: 1rem 1.25rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: white;
          font-size: 0.95rem;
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

        .thank-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: white;
          line-height: 1.3;
          margin-bottom: 1.5rem;
        }

        .year-transition {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .past, .future {
          padding: 0.75rem 1.25rem;
          border-radius: 100px;
          font-size: 0.9rem;
        }

        .past {
          background: rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.85);
        }

        .future {
          background: rgba(255,255,255,0.2);
          color: white;
          font-weight: 600;
        }

        .closing-message {
          font-size: 1rem;
          color: rgba(255,255,255,0.9);
          margin-bottom: 1.5rem;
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

        /* ============================================
           RESPONSIVE STYLES - TABLET
           ============================================ */
        @media (max-width: 768px) {
          .slide {
            padding: 1.5rem;
          }

          .content {
            max-width: 100%;
          }

          .year-20, .year-25 {
            font-size: 5.5rem;
          }

          .wrapped-text {
            font-size: 2rem;
          }

          .tagline {
            font-size: 0.875rem;
          }

          .greeting {
            font-size: 1.75rem;
          }

          .intro-text {
            font-size: 1rem;
          }

          .slide-title {
            font-size: 1.75rem;
          }

          .stat-value {
            font-size: 1.35rem;
          }

          .stat-text {
            font-size: 0.875rem;
          }

          .outcome-card p,
          .insight-card p {
            font-size: 0.875rem;
          }

          .outlook-item {
            font-size: 0.875rem;
            padding: 0.875rem 1rem;
          }

          .thank-title {
            font-size: 1.5rem;
          }

          .past, .future {
            font-size: 0.8rem;
            padding: 0.6rem 1rem;
          }

          /* Shapes - reduce size on tablet */
          .slide-intro .shape-1 {
            width: 200px;
            height: 200px;
            top: -80px;
            right: -80px;
          }

          .slide-intro .shape-2 {
            width: 150px;
            height: 75px;
          }

          .slide-intro .shape-3 {
            width: 100px;
            height: 50px;
          }

          .slide-platform .shape-ring {
            width: 300px;
            height: 300px;
            border-width: 30px;
          }

          .slide-platform .shape-dot {
            width: 80px;
            height: 80px;
          }

          .slide-risk .shape-shield {
            width: 150px;
            height: 150px;
          }

          .slide-compliance .shape-check {
            width: 100px;
            height: 100px;
          }

          .slide-audit .shape-clock {
            width: 120px;
            height: 120px;
            border-width: 15px;
          }

          .slide-outlook .shape-sun {
            width: 120px;
            height: 120px;
            bottom: 60px;
          }

          .slide-thankyou .shape-confetti-1 { width: 45px; height: 45px; }
          .slide-thankyou .shape-confetti-2 { width: 30px; height: 30px; }
          .slide-thankyou .shape-confetti-3 { width: 38px; height: 38px; }
          .slide-thankyou .shape-confetti-4 { width: 22px; height: 22px; }
          .slide-thankyou .shape-confetti-5 { width: 18px; height: 18px; }
          .slide-thankyou .shape-confetti-6 { width: 26px; height: 26px; }
        }

        /* ============================================
           RESPONSIVE STYLES - MOBILE
           ============================================ */
        @media (max-width: 480px) {
          .slide {
            padding: 1.25rem;
            padding-top: 2rem;
            padding-bottom: 3rem;
          }

          .content {
            max-width: 100%;
          }

          /* Intro Slide Mobile */
          .org-icon {
            width: 60px;
            height: 60px;
            font-size: 1.5rem;
          }

          .org-badge {
            margin-bottom: 1rem;
          }

          .intro-heading {
            font-size: 1rem;
          }

          .year-display {
            margin: 0.25rem 0;
          }

          .year-20, .year-25 {
            font-size: 4rem;
          }

          .wrapped-text {
            font-size: 1.5rem;
            margin-bottom: 0.75rem;
          }

          .tagline {
            font-size: 0.8rem;
            line-height: 1.4;
          }

          .scroll-indicator {
            bottom: 1.5rem;
            font-size: 0.75rem;
          }

          .scroll-arrow {
            width: 18px;
            height: 18px;
          }

          /* Intro Message Mobile */
          .greeting {
            font-size: 1.4rem;
            margin-bottom: 1rem;
          }

          .intro-text {
            font-size: 0.9rem;
            line-height: 1.5;
            margin-bottom: 1.5rem;
          }

          .highlight-box {
            padding: 1rem;
          }

          .highlight-box p {
            font-size: 0.875rem;
          }

          .highlight-box .emphasis {
            font-size: 0.95rem;
          }

          /* Common Elements Mobile */
          .slide-label {
            font-size: 0.7rem;
            letter-spacing: 0.1em;
            margin-bottom: 0.5rem;
          }

          .slide-title {
            font-size: 1.4rem;
            margin-bottom: 0.75rem;
          }

          .section-intro {
            font-size: 0.875rem;
            margin-bottom: 1rem;
          }

          /* Stats List Mobile */
          .stats-list {
            margin-bottom: 1.25rem;
          }

          .stat-line {
            padding: 0.6rem 0;
            gap: 0.25rem;
          }

          .stat-value {
            font-size: 1.2rem;
          }

          .stat-text {
            font-size: 0.8rem;
          }

          .stat-line.highlight {
            padding: 0.6rem;
            margin: 0.4rem 0;
          }

          .stat-line.frameworks {
            gap: 0.5rem;
          }

          .framework-badges {
            gap: 0.4rem;
          }

          .framework-badge {
            padding: 0.3rem 0.6rem;
            font-size: 0.65rem;
          }

          /* Cards Mobile */
          .outcome-card,
          .insight-card {
            padding: 1rem;
            border-radius: 12px;
          }

          .outcome-card p,
          .insight-card p {
            font-size: 0.8rem;
            line-height: 1.4;
          }

          .outcome-label,
          .insight-label {
            font-size: 0.75rem;
            margin-bottom: 0.2rem;
          }

          /* Outlook Mobile */
          .outlook-list {
            gap: 0.5rem;
          }

          .outlook-item {
            padding: 0.75rem 1rem;
            border-radius: 10px;
            font-size: 0.8rem;
            gap: 0.5rem;
          }

          .outlook-icon {
            font-size: 1rem;
          }

          /* Thank You Mobile */
          .logo-mark {
            width: 60px;
            height: 60px;
            margin-bottom: 1rem;
          }

          .thank-title {
            font-size: 1.25rem;
            margin-bottom: 1rem;
            line-height: 1.3;
          }

          .year-transition {
            gap: 0.4rem;
            margin-bottom: 1rem;
          }

          .past, .future {
            padding: 0.5rem 0.875rem;
            font-size: 0.75rem;
            border-radius: 50px;
          }

          .closing-message {
            font-size: 0.875rem;
            margin-bottom: 1.25rem;
          }

          .share-btn {
            padding: 0.875rem 1.5rem;
            font-size: 0.9rem;
          }

          /* Progress Indicator Mobile */
          .progress-indicator {
            right: 0.5rem;
            gap: 0.4rem;
          }

          .progress-dot {
            width: 6px;
            height: 6px;
          }

          .progress-dot.active {
            transform: scale(1.4);
          }

          /* Shapes - Mobile Sizes */
          .slide-intro .shape-1 {
            width: 150px;
            height: 150px;
            top: -60px;
            right: -60px;
          }

          .slide-intro .shape-2 {
            width: 100px;
            height: 50px;
            bottom: 25%;
            left: -30px;
          }

          .slide-intro .shape-3 {
            width: 70px;
            height: 35px;
            bottom: 18%;
            left: 5%;
          }

          .slide-intro-message .shape-circle-1 {
            width: 120px;
            height: 120px;
            right: -50px;
          }

          .slide-intro-message .shape-circle-2 {
            width: 100px;
            height: 100px;
            left: -40px;
          }

          .slide-platform .shape-ring {
            width: 200px;
            height: 200px;
            border-width: 20px;
            bottom: -100px;
            right: -100px;
          }

          .slide-platform .shape-dot {
            width: 60px;
            height: 60px;
            top: 5%;
            left: -10px;
          }

          .slide-platform .shape-dot-2 {
            width: 40px;
            height: 40px;
            top: 20%;
            right: 5%;
          }

          .slide-risk .shape-shield {
            width: 100px;
            height: 100px;
            top: 3%;
            right: -30px;
          }

          .slide-risk .shape-wave {
            height: 120px;
          }

          .slide-risk .shape-particle-1,
          .slide-risk .shape-particle-2,
          .slide-risk .shape-particle-3 {
            width: 12px;
            height: 12px;
          }

          .slide-compliance .shape-check {
            width: 80px;
            height: 80px;
            top: 3%;
            left: -25px;
          }

          .slide-compliance .shape-glow {
            width: 200px;
            height: 200px;
          }

          .slide-compliance .shape-ring-sm {
            width: 50px;
            height: 50px;
            border-width: 6px;
          }

          .slide-audit .shape-clock {
            width: 100px;
            height: 100px;
            border-width: 12px;
            top: 3%;
            right: -35px;
          }

          .slide-audit .shape-arc {
            width: 200px;
            height: 100px;
            left: -80px;
          }

          .slide-audit .shape-sparkle-1,
          .slide-audit .shape-sparkle-2 {
            width: 10px;
            height: 10px;
          }

          .slide-artefacts .shape-folder {
            width: 120px;
            height: 90px;
            right: -50px;
          }

          .slide-artefacts .shape-stack {
            width: 60px;
            height: 60px;
            left: -15px;
          }

          .slide-artefacts .shape-doc-1,
          .slide-artefacts .shape-doc-2 {
            width: 28px;
            height: 35px;
            border-width: 2px;
          }

          .slide-dspm .shape-eye {
            width: 120px;
            height: 60px;
            left: -40px;
          }

          .slide-dspm .shape-pulse {
            width: 150px;
            height: 150px;
            right: -70px;
          }

          .slide-dspm .shape-pulse-2 {
            width: 100px;
            height: 100px;
            right: -45px;
          }

          .slide-dspm .shape-data-1,
          .slide-dspm .shape-data-2 {
            width: 20px;
            height: 20px;
          }

          .slide-governance .shape-flow {
            width: 200px;
            height: 60px;
            right: -120px;
          }

          .slide-governance .shape-connect {
            width: 50px;
            height: 50px;
          }

          .slide-governance .shape-node-1,
          .slide-governance .shape-node-2,
          .slide-governance .shape-node-3 {
            width: 16px;
            height: 16px;
          }

          .slide-outlook .shape-sun {
            width: 100px;
            height: 100px;
            bottom: 50px;
          }

          .slide-outlook .shape-ray-1,
          .slide-outlook .shape-ray-2,
          .slide-outlook .shape-ray-3 {
            height: 40px;
            width: 3px;
          }

          .slide-outlook .shape-ray-1 { bottom: 150px; left: calc(50% - 45px); }
          .slide-outlook .shape-ray-2 { bottom: 155px; }
          .slide-outlook .shape-ray-3 { bottom: 150px; right: calc(50% - 45px); }

          .slide-thankyou .shape-confetti-1 { width: 35px; height: 35px; top: 8%; left: 5%; }
          .slide-thankyou .shape-confetti-2 { width: 25px; height: 25px; top: 15%; right: 10%; }
          .slide-thankyou .shape-confetti-3 { width: 30px; height: 30px; bottom: 20%; left: 3%; }
          .slide-thankyou .shape-confetti-4 { width: 18px; height: 18px; top: 28%; left: 3%; }
          .slide-thankyou .shape-confetti-5 { width: 15px; height: 15px; bottom: 35%; right: 5%; }
          .slide-thankyou .shape-confetti-6 { width: 22px; height: 22px; bottom: 12%; right: 10%; }
        }

        /* ============================================
           RESPONSIVE STYLES - SMALL MOBILE
           ============================================ */
        @media (max-width: 360px) {
          .slide {
            padding: 1rem;
            padding-top: 1.5rem;
            padding-bottom: 2.5rem;
          }

          .year-20, .year-25 {
            font-size: 3.5rem;
          }

          .wrapped-text {
            font-size: 1.25rem;
          }

          .greeting {
            font-size: 1.2rem;
          }

          .slide-title {
            font-size: 1.25rem;
          }

          .stat-value {
            font-size: 1.1rem;
          }

          .stat-text {
            font-size: 0.75rem;
          }

          .thank-title {
            font-size: 1.1rem;
          }

          .outlook-item {
            font-size: 0.75rem;
            padding: 0.6rem 0.8rem;
          }

          .share-btn {
            padding: 0.75rem 1.25rem;
            font-size: 0.85rem;
          }
        }

        /* ============================================
           LANDSCAPE MOBILE ADJUSTMENTS
           ============================================ */
        @media (max-height: 500px) and (orientation: landscape) {
          .slide {
            padding: 1rem 2rem;
            min-height: 100vh;
          }

          .content {
            max-width: 600px;
          }

          .year-20, .year-25 {
            font-size: 3rem;
          }

          .wrapped-text {
            font-size: 1.25rem;
          }

          .org-icon {
            width: 50px;
            height: 50px;
          }

          .org-badge {
            margin-bottom: 0.5rem;
          }

          .slide-title {
            font-size: 1.25rem;
            margin-bottom: 0.5rem;
          }

          .section-intro {
            margin-bottom: 0.5rem;
          }

          .stats-list {
            margin-bottom: 0.75rem;
          }

          .stat-line {
            padding: 0.4rem 0;
          }

          .outcome-card,
          .insight-card {
            padding: 0.75rem;
          }

          .scroll-indicator {
            display: none;
          }

          .outlook-list {
            gap: 0.4rem;
          }

          .outlook-item {
            padding: 0.5rem 0.75rem;
          }

          .logo-mark {
            width: 50px;
            height: 50px;
            margin-bottom: 0.75rem;
          }

          .thank-title {
            font-size: 1.1rem;
            margin-bottom: 0.75rem;
          }

          .year-transition {
            margin-bottom: 0.75rem;
          }
        }
      `}</style>

      <div className="wrapped-container" ref={containerRef}>
        {allSlides.map((slide, index) => (
          <div key={slide.id}>{renderSlide(slide, index)}</div>
        ))}
      </div>
      <ProgressIndicator current={currentSlide} total={allSlides.length} />
    </>
  );
}
