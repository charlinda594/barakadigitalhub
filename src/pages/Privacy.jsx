import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function Privacy() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("privacy-page");
    return () => document.body.classList.remove("privacy-page");
  }, []);

  return (
    <>
      <Helmet bodyAttributes={{ class: "privacy-page" }}>
        <title>Privacy Policy | Baraka Digital Hub</title>
        <meta
          name="description"
          content="Baraka Digital Hub privacy policy — how we handle data, protect client information, and maintain compliance."
        />
        <style>{`
  :root{
    --navy-deep:   #050b14;
    --navy-panel:  #081426;
    --navy-line:   rgba(255,255,255,0.08);
    --cyan:        #2DD9C8;
    --cyan-dim:    #1A8C80;
    --amber:       #FBBF63;
    --violet:      #8B5CF6;
    --teal:        #38BDF8;
    --text-hi:     #EAF1F8;
    --text-mid:    #9FB4CC;
    --text-dim:    #7A92B0;
    --mono: 'JetBrains Mono', monospace;
    --disp: 'Space Grotesk', sans-serif;
  }

  .privacy-page * { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  body.privacy-page {
    background: linear-gradient(180deg, #050b14 0%, #071826 42%, #061020 100%);
    color: var(--text-hi);
    font-family: var(--disp);
    line-height: 1.65;
    background-attachment: fixed;
  }

  body.privacy-page::before {
    content: "";
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 72px 72px;
    opacity: 0.16;
    pointer-events: none;
    z-index: 0;
  }

  body.privacy-page::after {
    content: "";
    position: fixed;
    inset: 0;
    background:
      radial-gradient(circle at 15% 12%, rgba(45,217,200,0.16), transparent 16%),
      radial-gradient(circle at 88% 22%, rgba(139,92,246,0.14), transparent 18%),
      radial-gradient(circle at 48% 78%, rgba(251,191,99,0.12), transparent 20%);
    opacity: 0.78;
    pointer-events: none;
    mix-blend-mode: screen;
    z-index: 0;
  }

  .privacy-page .page-shell {
    position: relative;
    min-height: 100vh;
    z-index: 1;
    overflow: hidden;
    padding-bottom: 80px;
  }

  .privacy-page .wrap {
    max-width: 1080px;
    margin: 0 auto;
    padding: 0 24px;
    position: relative;
    z-index: 1;
  }

  .privacy-page .hero {
    padding: 160px 0 56px;
    position: relative;
    overflow: hidden;
  }

  .privacy-page .hero::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(135deg, rgba(56,189,248,0.08), transparent 30%),
      radial-gradient(circle at 18% 22%, rgba(45,217,200,0.2), transparent 24%),
      radial-gradient(circle at 84% 24%, rgba(139,92,246,0.14), transparent 20%),
      radial-gradient(circle at 60% 82%, rgba(251,191,99,0.12), transparent 20%);
    pointer-events: none;
    opacity: 0.72;
    mix-blend-mode: screen;
    z-index: 0;
  }

  .privacy-page .hero::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0, rgba(255,255,255,0) 1px, rgba(255,255,255,0) 32px),
      repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0, rgba(255,255,255,0) 1px, rgba(255,255,255,0) 32px);
    pointer-events: none;
    opacity: 0.34;
    mix-blend-mode: overlay;
    z-index: 0;
  }

  .privacy-page .eyebrow {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--cyan);
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-bottom: 18px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .privacy-page h1 {
    font-size: clamp(36px, 5.4vw, 62px);
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.5px;
    max-width: 760px;
    color: var(--text-hi) !important;
  }

  .privacy-page .accent {
    background: linear-gradient(90deg, var(--cyan), var(--teal), var(--violet));
    -webkit-background-clip: text;
    color: transparent;
  }

  .privacy-page .hero-sub {
    margin-top: 24px;
    font-size: 17.5px;
    color: var(--text-mid);
    max-width: 680px;
    line-height: 1.75;
  }

  .privacy-page .hero-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }

  .privacy-page .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    border-radius: 999px;
    background: rgba(52, 62, 97, 0.7);
    border: 1px solid rgba(255,255,255,0.08);
    color: var(--text-hi);
    font-size: 0.82rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .privacy-page .hero-cta {
    margin-top: 34px;
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    position: relative;
    z-index: 2;
  }

  body.privacy-page .btn {
    font-family: var(--mono) !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    padding: 14px 26px !important;
    border-radius: 12px !important;
    text-decoration: none !important;
    letter-spacing: 0.08em !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 10px !important;
    transition: all .22s ease !important;
    color: #ffffff !important;
    -webkit-text-fill-color: #ffffff !important;
    text-shadow: none !important;
    position: relative !important;
    z-index: 3 !important;
  }

  body.privacy-page .btn-primary {
    background: linear-gradient(135deg, #0f4fad, #118ab2) !important;
    color: #ffffff !important;
    -webkit-text-fill-color: #ffffff !important;
    border: none !important;
    box-shadow: 0 18px 42px rgba(15,55,100,0.28) !important;
    cursor: pointer !important;
    position: relative !important;
    z-index: 3 !important;
  }

  body.privacy-page .btn-primary:hover {
    transform: translateY(-2px) !important;
    color: #ffffff !important;
    -webkit-text-fill-color: #ffffff !important;
  }

  .privacy-page .hero-metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 28px;
  }

  .privacy-page .metric-card {
    background: rgba(10,18,34,0.9);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .privacy-page .metric-card strong {
    font-size: 1.55rem;
    color: #fff;
    letter-spacing: -0.02em;
  }

  .privacy-page .metric-card span {
    color: var(--text-mid);
    font-size: 0.95rem;
    line-height: 1.6;
  }

  .privacy-page .section {
    padding: 64px 0;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(8,16,30,0.82);
    border-radius: 28px;
    position: relative;
    overflow: hidden;
    margin: 16px auto 0;
  }

  .privacy-page .section::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle at 20% 20%, rgba(45,217,200,0.08), transparent 20%),
      radial-gradient(circle at 80% 15%, rgba(139,92,246,0.06), transparent 18%),
      linear-gradient(180deg, rgba(255,255,255,0.02), transparent 35%);
    pointer-events: none;
  }

  .privacy-page .section-head {
    position: relative;
    z-index: 2;
    margin-bottom: 36px;
  }

  .privacy-page .section-num {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--cyan);
    letter-spacing: 2px;
    margin-bottom: 10px;
  }

  .privacy-page .section-title {
    font-size: clamp(24px, 3vw, 32px);
    font-weight: 700;
    letter-spacing: -0.3px;
  }

  .privacy-page .section-desc {
    margin-top: 12px;
    color: var(--text-mid);
    max-width: 640px;
    font-size: 15px;
  }

  .privacy-page .grid-two,
  .privacy-page .grid-four {
    display: grid;
    gap: 16px;
  }

  .privacy-page .grid-two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .privacy-page .grid-four {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .privacy-page .card,
  .privacy-page .metric-card {
    background: linear-gradient(180deg, rgba(8,16,34,0.95), rgba(11,24,44,0.95));
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 18px;
    box-shadow: 0 18px 40px rgba(0,0,0,0.19);
  }

  .privacy-page .card {
    padding: 24px 20px;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .privacy-page .card h4,
  .privacy-page .section-title,
  .privacy-page .metric-card strong,
  .privacy-page .contact-card h2 {
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--text-hi) !important;
  }

  .privacy-page .card p,
  .privacy-page .card li,
  .privacy-page .card strong,
  .privacy-page .section-desc,
  .privacy-page .bullet-list li,
  .privacy-page .bullet-list li strong,
  .privacy-page .hero-sub,
  .privacy-page .metric-card span,
  .privacy-page .policy-note,
  .privacy-page .contact-card p {
    color: var(--text-hi) !important;
    opacity: 1 !important;
  }

  .privacy-page .bullet-list {
    list-style: none;
    padding: 0;
    margin: 18px 0 0;
    display: grid;
    gap: 10px;
  }

  .privacy-page .bullet-list li {
    display: flex;
    gap: 8px;
    align-items: flex-start;
    line-height: 1.75;
  }

  .privacy-page .bullet-list li::before {
    content: "•";
    color: var(--cyan);
    margin-top: -1px;
  }

  .privacy-page .policy-note {
    font-size: 15px;
    margin-top: 12px;
    max-width: 640px;
  }

  .privacy-page .contact-card {
    text-align: center;
    padding-top: 20px;
  }

  .privacy-page .contact-card h2 {
    font-size: clamp(28px, 4vw, 42px);
    font-weight: 700;
    letter-spacing: -0.5px;
    max-width: 680px;
    margin: 0 auto 18px;
    color: var(--text-hi) !important;
  }

  .privacy-page .contact-card p {
    color: var(--text-hi) !important;
    max-width: 540px;
    margin: 0 auto 36px;
    font-size: 15.5px;
    opacity: 1 !important;
  }

  .privacy-page .contact-card a,
  .privacy-page .contact-card a:hover,
  .privacy-page .contact-card a:visited {
    color: var(--cyan) !important;
    text-decoration: none;
  }

  @media (max-width: 860px) {
    .privacy-page .hero-metrics,
    .privacy-page .grid-four {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .privacy-page .grid-two {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 520px) {
    .privacy-page .hero-metrics,
    .privacy-page .grid-four,
    .privacy-page .grid-two {
      grid-template-columns: 1fr;
    }
  }
        `}</style>
      </Helmet>

      <div className="page-shell">
        <div className="hero">
          <div className="wrap">
            <div className="eyebrow">compliance & privacy // framework-aligned</div>
            <h1>Privacy &amp; <span className="accent">Data Protection</span></h1>
            <p className="hero-sub">
              Baraka Digital Hub is committed to protecting your data and operating with transparency. This page summarises our security, retention and data subject rights, following ISO frameworks and applicable Kenyan and international data protection standards.
            </p>
            <div className="hero-badges">
              <span className="hero-badge">ISO 27001</span>
              <span className="hero-badge">ISO 9001</span>
              <span className="hero-badge">GDPR principles</span>
              <span className="hero-badge">Kenya DPA 2019</span>
            </div>
            <div className="hero-cta">
              <button type="button" className="btn btn-primary" onClick={() => navigate("contact")}>Contact our team →</button>
            </div>
            <div className="hero-metrics">
              <div className="metric-card">
                <strong>ISO 27001</strong>
                <span>Information security practices are structured around international risk-management principles.</span>
              </div>
              <div className="metric-card">
                <strong>ISO 9001</strong>
                <span>Quality procedures are documented, measurable, and continuously improved.</span>
              </div>
              <div className="metric-card">
                <strong>Rights-based</strong>
                <span>Clients can request access, correction, deletion, portability, restriction, and objection.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="section-num">01 — ISO 27001</div>
              <h2 className="section-title">ISO 27001</h2>
              <p className="section-desc">Our information security practices are structured around ISO 27001 principles — the international standard for managing information security risks.</p>
            </div>
            <ul className="bullet-list">
              <li>All staff sign NDAs before accessing client data</li>
              <li>Locked workstations during client work sessions</li>
              <li>No personal devices permitted in project areas</li>
              <li>Managed company email accounts for all contractors</li>
              <li>Role-based access controls — only assigned personnel access project data</li>
              <li>Client data deleted upon project completion</li>
            </ul>
          </div>
        </div>

        <div className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="section-num">02 — ISO 9001</div>
              <h2 className="section-title">ISO 9001</h2>
              <p className="section-desc">Our quality procedures follow ISO 9001 principles — ensuring consistent, measurable, and continuously improving service delivery.</p>
            </div>
            <ul className="bullet-list">
              <li>Documented procedures for every service type</li>
              <li>Minimum 95% certification pass before any live project</li>
              <li>100% QA review after first pass — not spot-checking</li>
              <li>Error logging with root-cause categorisation</li>
              <li>Weekly accuracy and performance reports to clients</li>
              <li>Continuous improvement through targeted retraining</li>
            </ul>
          </div>
        </div>

        <div className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="section-num">03 — What we collect</div>
              <h2 className="section-title">What we collect</h2>
            </div>
            <div className="grid-two">
              <div className="card">
                <h4>Client-provided data</h4>
                <p>Project files and task materials shared for annotation, transcription, or processing; contact information for communication and invoicing; platform credentials if operating within your environment.</p>
              </div>
              <div className="card">
                <h4>Website visitor data</h4>
                <p>Name and email submitted via contact forms; general analytics (page visits, device type) with no personal identifiers; no advertising cookies or tracking pixels.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="section-num">04 — Retention &amp; deletion</div>
              <h2 className="section-title">Retention &amp; deletion</h2>
            </div>
            <div className="grid-four">
              <div className="card">
                <h4>Project data</h4>
                <p><strong>Deleted at completion:</strong> All client files and task materials are securely deleted upon project sign-off.</p>
              </div>
              <div className="card">
                <h4>Contact records</h4>
                <p><strong>Up to 24 months:</strong> Business contact details retained for relationship management; erasable on request.</p>
              </div>
              <div className="card">
                <h4>Invoicing &amp; billing</h4>
                <p><strong>7 years:</strong> Financial records retained in compliance with Kenyan tax regulations.</p>
              </div>
              <div className="card">
                <h4>NDAs &amp; agreements</h4>
                <p><strong>Duration + 5 years:</strong> Contractual documents retained for legal compliance and audit purposes.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="section-num">05 — Your rights</div>
              <h2 className="section-title">Your rights</h2>
              <p className="section-desc">In alignment with GDPR principles and the Kenya Data Protection Act 2019, you have the following rights over any personal data we hold:</p>
            </div>
            <ul className="bullet-list">
              <li><strong>Access</strong> — Request a copy of any personal data we hold about you</li>
              <li><strong>Rectification</strong> — Ask us to correct inaccurate or incomplete data</li>
              <li><strong>Erasure</strong> — Request deletion of your personal data at any time</li>
              <li><strong>Portability</strong> — Receive your data in a structured, machine-readable format</li>
              <li><strong>Restriction</strong> — Ask us to limit how we process your data</li>
              <li><strong>Objection</strong> — Object to processing where legitimate interest applies</li>
            </ul>
          </div>
        </div>

        <div className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="section-num">06 — Regulatory basis &amp; frameworks</div>
              <h2 className="section-title">Regulatory basis &amp; frameworks</h2>
            </div>
            <ul className="bullet-list">
              <li><strong>Kenya Data Protection Act 2019</strong> — Our primary regulatory obligation; we are committed to registration with the ODPC as we formalise operations.</li>
              <li><strong>GDPR Principles (EU)</strong> — Applied voluntarily to all international client engagements.</li>
              <li><strong>ISO 27001</strong> — Our information security controls are structured in alignment with this framework; we are working toward formal third-party certification.</li>
              <li><strong>ISO 9001</strong> — Our quality management follows ISO 9001 with documented procedures, QA checkpoints, and continuous improvement cycles.</li>
            </ul>
          </div>
        </div>

        <div className="section contact-card">
          <div className="wrap">
            <div className="section-head">
              <div className="section-num">07 — Questions or requests?</div>
              <h2>Questions or requests?</h2>
              <p>
                For a detailed Data Processing Agreement (DPA), privacy impact assessment, or to exercise your rights, contact our Data Protection Officer at <a href="mailto:projects@barakadigitalhub.com">projects@barakadigitalhub.com</a>.
              </p>
            </div>
            <div className="hero-cta" style={{ justifyContent: "center" }}>
              <button type="button" className="btn btn-primary" onClick={() => navigate("contact")}>Contact our team →</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Privacy;
