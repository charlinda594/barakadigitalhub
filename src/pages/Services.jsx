import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();
  return (
    <>
      <Helmet>
        <title>AI Data Annotation & Training Services | Baraka Digital Hub</title>
        <meta
          name="description"
          content="Expert computer vision annotation, NLP, audio processing, LLM training, healthcare claims processing, KYC and invoice verification services from our Nairobi-based team."
        />
        <meta name="keywords" content="AI data annotation, computer vision, NLP, audio transcription, RLHF, CCTV monitoring, healthcare claims processing, medical coding, KYC, invoice verification, BPO" />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href="https://barakadigitalhub.vercel.app/services" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="AI Data Annotation & Training Services | Baraka Digital Hub" />
        <meta property="og:description" content="Expert computer vision annotation, NLP, audio processing, LLM training, healthcare claims processing, KYC and invoice verification services from our Nairobi-based team." />
        <meta property="og:url" content="https://barakadigitalhub.vercel.app/services" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="AI Data Annotation & Training Services | Baraka Digital Hub" />
        <meta name="twitter:description" content="Expert computer vision annotation, NLP, audio processing, LLM training, healthcare claims processing, KYC and invoice verification services from our Nairobi-based team." />
      </Helmet>
      <div style={{ position: "relative", background: "linear-gradient(180deg, #061523 0%, #040d1f 100%)", color: "#e2e8f0", minHeight: "100vh", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 18% 18%, rgba(56,189,248,.28), transparent 24%), radial-gradient(circle at 86% 12%, rgba(16,185,129,.24), transparent 20%), radial-gradient(circle at 30% 78%, rgba(74,222,128,.16), transparent 28%)", mixBlendMode: "screen", opacity: 0.92, filter: "blur(1px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(90deg, rgba(56,189,248,.04) 0, rgba(56,189,248,.04) 1px, transparent 1px, transparent 36px), repeating-linear-gradient(0deg, rgba(16,185,129,.03) 0, rgba(16,185,129,.03) 1px, transparent 1px, transparent 36px)", backgroundSize: "44px 44px", opacity: 0.28, pointerEvents: "none", animation: "hero-grid-move 18s linear infinite" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 22% 14%, rgba(56,189,248,.20), transparent 18%), radial-gradient(circle at 82% 14%, rgba(16,185,129,.20), transparent 20%), radial-gradient(circle at 58% 78%, rgba(74,222,128,.14), transparent 20%), linear-gradient(180deg, rgba(15,23,58,.10) 0%, transparent 40%)", pointerEvents: "none", mixBlendMode: "screen", opacity: 0.68 }} />
        <style>{`@keyframes hero-grid-move { from { background-position: 0 0; } to { background-position: 44px 44px; } }`}</style>
        <div style={{ position: "relative", zIndex: 1 }}>
      <section className="section-block service-hero section-intro section-tech-bg" style={{ background: "transparent" }}>
        <div className="text-block">
          <p className="highlight-pill">Our Services</p>
          <h1 style={{ color: "#f8fafc" }}>What we deliver</h1>
          <p style={{ color: "rgba(226,232,240,.84)" }}>
            Baraka Digital Hub provides AI data operations, human-in-the-loop AI, and BPO services to clients worldwide. We act as a managed execution layer for AI systems and data-heavy enterprise operations, integrating into client infrastructure with minimal disruption. Every engagement is backed by a certified workforce, independent QA, and structured reporting built for production-grade delivery.
          </p>
        </div>
      </section>

      <section className="section-block section-tech-bg" style={{ background: "transparent" }}>
        <div className="service-grid">
          <article className="service-card accent-cyan" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">🤖</span>
            <h3 style={{ color: "#f8fafc" }}>AI Data Services</h3>
            <p className="service-highlight" style={{ color: "#7dd3fc" }}>Modality-specialized annotation and data operations</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              We deliver high-quality datasets for computer vision, language, and audio applications:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>Computer Vision Annotation:</strong> bounding boxes, segmentation, pose estimation, image classification, 3D point cloud annotation, video tracking</li>
              <li><strong>Language AI / NLP:</strong> NER, sentiment & intent labeling, text classification, QA generation, dialogue annotation, document review</li>
              <li><strong>Audio & Speech Processing:</strong> transcription, speaker diarization, audio tagging, phonetic annotation, keyword spotting, captioning, transcription QA</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Each project is overseen by quality systems and delivered by trained professionals following global standards.
            </p>
          </article>

          <article className="service-card accent-purple" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">🧠</span>
            <h3 style={{ color: "#f8fafc" }}>Human-in-the-Loop AI</h3>
            <p className="service-highlight" style={{ color: "#e879f9" }}>RLHF, model evaluation, and content safety workflows</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              We support AI teams with human review and evaluation processes that improve model reliability and trust:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>LLM Training & RLHF:</strong> preference ranking, instruction evaluation, response quality assessment, hallucination review, prompt refinement</li>
              <li><strong>Model Output Review:</strong> accuracy, safety, tone, policy compliance, benchmark dataset creation, data auditing</li>
              <li><strong>Content Moderation:</strong> text, image, and video review, harm classification, multi-category policy enforcement</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Structured QA and documented workflows make outputs consistent, auditable, and safer.
            </p>
          </article>

          <article className="service-card accent-cyan" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">🌐</span>
            <h3 style={{ color: "#f8fafc" }}>Localization &amp; Multilingual AI</h3>
            <p className="service-highlight" style={{ color: "#2dd4bf" }}>Dubbing, translation, and cultural adaptation for regional language ecosystems</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              We help teams adapt content and datasets for multilingual markets with linguistically grounded QA:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>Video &amp; audio dubbing:</strong> Swahili, Kikuyu, Dholuo, and more</li>
              <li><strong>Subtitle translation &amp; localization:</strong> culturally adapted captioning and timing review</li>
              <li><strong>Multilingual dataset annotation &amp; QA:</strong> language-aware labeling and reviewer checks</li>
              <li><strong>Cultural &amp; linguistic adaptation review:</strong> contextual consistency for market-specific content</li>
              <li><strong>Low-resource language transcription:</strong> support for underserved language workflows</li>
              <li><strong>Translation quality benchmarking:</strong> evaluation against consistency, tone, and accuracy targets</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Built for organizations expanding into multilingual AI, media, and regional customer experiences.
            </p>
          </article>

          <article className="service-card accent-sunset" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">🏥</span>
            <h3 style={{ color: "#f8fafc" }}>Healthcare &amp; Medical Claims Processing</h3>
            <p className="service-highlight" style={{ color: "#fb7185" }}>Secure clinical data workflows, claims intake and adjudication</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              We provide PHI-aware processing pipelines and expert review for healthcare datasets and claims operations:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>Clinical data annotation:</strong> ICD coding, structured extraction, clinical entity tagging</li>
              <li><strong>Claims intake &amp; adjudication:</strong> validation, eligibility checks, exception routing and resolution</li>
              <li><strong>PHI-safe handling:</strong> role-based access, encryption, and audit trails for healthcare compliance</li>
              <li><strong>Regulatory-ready reporting:</strong> secure retention and audit logs for payer and provider requirements</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Tailored workflows that balance clinical accuracy, security, and operational efficiency.
            </p>
          </article>

          <article className="service-card accent-purple" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">🧾</span>
            <h3 style={{ color: "#f8fafc" }}>Finance — KYC &amp; Invoice Verification</h3>
            <p className="service-highlight" style={{ color: "#e879f9" }}>Identity verification, document validation and invoice reconciliation</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              End-to-end financial document workflows for compliance and accuracy in payments and onboarding:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>KYC &amp; identity checks:</strong> ID parsing, document verification, PEP and sanctions screening</li>
              <li><strong>Invoice verification:</strong> PO matching, line-item reconciliation, duplicate detection and exception handling</li>
              <li><strong>Secure processing:</strong> encrypted handling of financial records and access controls</li>
              <li><strong>Compliance &amp; audit support:</strong> traceable logs and reporting for regulatory reviews</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Scalable, auditable processes that reduce risk and accelerate finance operations.
            </p>
          </article>

          <article className="service-card accent-purple" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">🗂️</span>
            <h3 style={{ color: "#f8fafc" }}>Data Collection &amp; Sourcing</h3>
            <p className="service-highlight" style={{ color: "#e879f9" }}>Field-first data acquisition, licensing, and consent-aware sourcing</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              We support data acquisition programs that need reliable capture and defensible governance:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>Crowdsourced image, audio &amp; video capture:</strong> scalable collection for model readiness</li>
              <li><strong>Field data collection campaigns:</strong> managed outreach and in-country execution</li>
              <li><strong>Synthetic data generation:</strong> augmentation for training and robustness testing</li>
              <li><strong>Survey &amp; structured data collection:</strong> organized, high-quality data gathering</li>
              <li><strong>Web &amp; public dataset sourcing:</strong> collection aligned with project requirements</li>
              <li><strong>Data licensing &amp; consent management:</strong> compliance support for lawful data operations</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Practical sourcing workflows that balance speed, compliance, and quality from collection through handoff.
            </p>
          </article>

          <article className="service-card accent-cyan" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">📹</span>
            <h3 style={{ color: "#f8fafc" }}>Live CCTV Monitoring</h3>
            <p className="service-highlight" style={{ color: "#2dd4bf" }}>Real-time surveillance oversight with rapid escalation and response support</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              Our monitoring workflows support sites, facilities, and high-value assets with disciplined review and reporting:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>24/7 Live Monitoring:</strong> continuous surveillance oversight for commercial, residential, and operational spaces</li>
              <li><strong>Incident Triage:</strong> motion-based review, event tagging, and audit-friendly incident logs</li>
              <li><strong>Escalation & Reporting:</strong> rapid communication to security teams with structured status updates</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Designed for organizations that need dependable oversight without sacrificing responsiveness or accountability.
            </p>
          </article>

          <article className="service-card accent-sunset" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">📊</span>
            <h3 style={{ color: "#f8fafc" }}>BPO &amp; Back-Office</h3>
            <p className="service-highlight" style={{ color: "#fbbf24" }}>Reliable operations for enterprise workflows and support</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              We deliver structured execution for research, data entry, support, and virtual assistance:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>Data Entry &amp; Processing:</strong> high-volume entry, document extraction, form completion, CRM updates</li>
              <li><strong>Research &amp; Virtual Assistance:</strong> web research, lead generation, competitive analysis, administrative operations</li>
              <li><strong>Customer &amp; Email Support:</strong> ticket triage, query handling, escalation management, response drafting</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Dedicated project management and independent QA keep every workflow transparent and reliable.
            </p>
          </article>

          <article className="service-card accent-sunset" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">🏥</span>
            <h3 style={{ color: "#f8fafc" }}>Healthcare & Medical Claims Processing</h3>
            <p className="service-highlight" style={{ color: "#fb7185" }}>Secure clinical data workflows, claims intake and adjudication</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              We provide PHI-aware processing pipelines and expert review for healthcare datasets and claims operations:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>Clinical data annotation:</strong> ICD coding, structured extraction, clinical entity tagging</li>
              <li><strong>Claims intake & adjudication:</strong> validation, eligibility checks, exception routing and resolution</li>
              <li><strong>PHI-safe handling:</strong> role-based access, encryption, and audit trails for healthcare compliance</li>
              <li><strong>Regulatory-ready reporting:</strong> secure retention and audit logs for payer and provider requirements</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Tailored workflows that balance clinical accuracy, security, and operational efficiency.
            </p>
          </article>

          <article className="service-card accent-purple" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 28, color: "#e2e8f0", padding: "32px 28px" }}>
            <span className="feature-icon">🧾</span>
            <h3 style={{ color: "#f8fafc" }}>Finance — KYC & Invoice Verification</h3>
            <p className="service-highlight" style={{ color: "#e879f9" }}>Identity verification, document validation and invoice reconciliation</p>
            <p style={{ color: "rgba(226,232,240,.85)" }}>
              End-to-end financial document workflows for compliance and accuracy in payments and onboarding:
            </p>
            <ul className="service-list" style={{ color: "rgba(226,232,240,.85)" }}>
              <li><strong>KYC & identity checks:</strong> ID parsing, document verification, PEP and sanctions screening</li>
              <li><strong>Invoice verification:</strong> PO matching, line-item reconciliation, duplicate detection and exception handling</li>
              <li><strong>Secure processing:</strong> encrypted handling of financial records and access controls</li>
              <li><strong>Compliance & audit support:</strong> traceable logs and reporting for regulatory reviews</li>
            </ul>
            <p className="service-note" style={{ color: "rgba(226,232,240,.85)" }}>
              Scalable, auditable processes that reduce risk and accelerate finance operations.
            </p>
          </article>
        </div>
      </section>

      <section className="section-block accent" style={{ background: "transparent" }}>
        <div className="text-block">
          <h2 style={{ color: "#f8fafc" }}>Why partner with us?</h2>
          <div className="why-grid">
            <article className="why-card accent-cyan" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 16, color: "#e2e8f0", padding: "24px 20px" }}>
              <span className="feature-icon">✔</span>
              <h3 style={{ color: "#f8fafc" }}>Quality assurance</h3>
              <p style={{ color: "rgba(226,232,240,.85)" }}>Multiple review layers ensure production-grade quality on every deliverable.</p>
            </article>
            <article className="why-card accent-purple" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 16, color: "#e2e8f0", padding: "24px 20px" }}>
              <span className="feature-icon">🌍</span>
              <h3 style={{ color: "#f8fafc" }}>Global readiness</h3>
              <p style={{ color: "rgba(226,232,240,.85)" }}>Responsive across time zones, reliable communication, and professional operations.</p>
            </article>
            <article className="why-card accent-sunset" style={{ background: "rgba(1,12,32,.72)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 16, color: "#e2e8f0", padding: "24px 20px" }}>
              <span className="feature-icon">❤️</span>
              <h3 style={{ color: "#f8fafc" }}>Social impact</h3>
              <p style={{ color: "rgba(226,232,240,.85)" }}>Your partnership funds youth employment, skills development, and community support in Nairobi.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-block cta-section" style={{ background: "transparent" }}>
        <div style={{ marginTop: 48, background: "linear-gradient(135deg, rgba(29,78,216,0.96), rgba(6,95,170,0.94))", borderRadius: 24, padding: "40px 36px", textAlign: "center", boxShadow: "0 24px 64px rgba(0,0,0,0.28)" }}>
          <h3 className="font-display" style={{ fontSize: "1.4rem", fontWeight: 800, color: "white", marginBottom: 12 }}>Need a custom workflow?</h3>
          <p style={{ color: "rgba(255,255,255,0.88)", marginBottom: 24, fontSize: "1rem" }}>We tailor annotation pipelines to your exact tooling, formats, and quality thresholds.</p>
          <button onClick={() => navigate("/pilot")} style={{ background: "#ffffff", color: "#0f4fad", border: "none", borderRadius: 12, padding: "14px 28px", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}>
            Start a Pilot →
          </button>
        </div>
      </section>
      
      </div>
    </>
  );
}

export default Services;
