import { Helmet } from "react-helmet-async";

function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Baraka Digital Hub</title>
        <meta
          name="description"
          content="Baraka Digital Hub privacy policy — how we handle data, protect client information, and maintain compliance."
        />
      </Helmet>
      <div className="privacy-page" style={{ background: "#ffffff", color: "#0f172a", minHeight: "100vh" }}>
        <section className="section-block contact-hero section-intro" style={{ background: "transparent", color: "#0f172a" }}>
          <div className="text-block">
            <p className="highlight-pill">Compliance & privacy</p>
            <h1>Privacy & Data Protection</h1>
            <p className="section-copy">
              Baraka Digital Hub is committed to protecting your data and operating with transparency. This page summarises our security, retention and data subject rights, following ISO frameworks and applicable Kenyan and international data protection standards.
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="text-block">
            <div style={{ display: 'grid', gap: 28 }}>
              <article>
                <h3 className="section-title soft">ISO 27001</h3>
                <p className="section-copy">Our information security practices are structured around ISO 27001 principles — the international standard for managing information security risks.</p>
                <ul className="section-copy">
                  <li>All staff sign NDAs before accessing client data</li>
                  <li>Locked workstations during client work sessions</li>
                  <li>No personal devices permitted in project areas</li>
                  <li>Managed company email accounts for all contractors</li>
                  <li>Role-based access controls — only assigned personnel access project data</li>
                  <li>Client data deleted upon project completion</li>
                </ul>
              </article>

              <article>
                <h3 className="section-title soft">ISO 9001</h3>
                <p className="section-copy">Our quality procedures follow ISO 9001 principles — ensuring consistent, measurable, and continuously improving service delivery.</p>
                <ul className="section-copy">
                  <li>Documented procedures for every service type</li>
                  <li>Minimum 95% certification pass before any live project</li>
                  <li>100% QA review after first pass — not spot-checking</li>
                  <li>Error logging with root-cause categorisation</li>
                  <li>Weekly accuracy and performance reports to clients</li>
                  <li>Continuous improvement through targeted retraining</li>
                </ul>
              </article>

              <article>
                <h3 className="section-title soft">What we collect</h3>
                <div className="card-grid" style={{ marginTop: 12 }}>
                  <div className="card">
                    <h4>Client-provided data</h4>
                    <p className="section-copy">Project files and task materials shared for annotation, transcription, or processing; contact information for communication and invoicing; platform credentials if operating within your environment.</p>
                  </div>

                  <div className="card">
                    <h4>Website visitor data</h4>
                    <p className="section-copy">Name and email submitted via contact forms; general analytics (page visits, device type) with no personal identifiers; no advertising cookies or tracking pixels.</p>
                  </div>
                </div>
              </article>

              <article>
                <h3 className="section-title soft">Retention & deletion</h3>
                <div className="card-grid" style={{ marginTop: 12 }}>
                  <div className="card">
                    <h4>Project data</h4>
                    <p className="section-copy"><strong>Deleted at completion:</strong> All client files and task materials are securely deleted upon project sign-off.</p>
                  </div>

                  <div className="card">
                    <h4>Contact records</h4>
                    <p className="section-copy"><strong>Up to 24 months:</strong> Business contact details retained for relationship management; erasable on request.</p>
                  </div>

                  <div className="card">
                    <h4>Invoicing & billing</h4>
                    <p className="section-copy"><strong>7 years:</strong> Financial records retained in compliance with Kenyan tax regulations.</p>
                  </div>

                  <div className="card">
                    <h4>NDAs & agreements</h4>
                    <p className="section-copy"><strong>Duration + 5 years:</strong> Contractual documents retained for legal compliance and audit purposes.</p>
                  </div>
                </div>
              </article>

              <article>
                <h3 className="section-title soft">Your rights</h3>
                <p className="section-copy">In alignment with GDPR principles and the Kenya Data Protection Act 2019, you have the following rights over any personal data we hold:</p>
                <ul className="section-copy">
                  <li><strong>Access</strong> — Request a copy of any personal data we hold about you</li>
                  <li><strong>Rectification</strong> — Ask us to correct inaccurate or incomplete data</li>
                  <li><strong>Erasure</strong> — Request deletion of your personal data at any time</li>
                  <li><strong>Portability</strong> — Receive your data in a structured, machine-readable format</li>
                  <li><strong>Restriction</strong> — Ask us to limit how we process your data</li>
                  <li><strong>Objection</strong> — Object to processing where legitimate interest applies</li>
                </ul>
              </article>

              <article>
                <h3 className="section-title soft">Regulatory basis & frameworks</h3>
                <ul className="section-copy">
                  <li><strong>Kenya Data Protection Act 2019</strong> — Our primary regulatory obligation; we are committed to registration with the ODPC as we formalise operations.</li>
                  <li><strong>GDPR Principles (EU)</strong> — Applied voluntarily to all international client engagements.</li>
                  <li><strong>ISO 27001</strong> — Our information security controls are structured in alignment with this framework; we are working toward formal third-party certification.</li>
                  <li><strong>ISO 9001</strong> — Our quality management follows ISO 9001 with documented procedures, QA checkpoints, and continuous improvement cycles.</li>
                </ul>
              </article>

            </div>
          </div>
        </section>

        <section className="section-block accent">
          <div className="text-block">
            <div className="impact-cta">
              <h3>Questions or requests?</h3>
              <p className="section-copy">For a detailed Data Processing Agreement (DPA), privacy impact assessment, or to exercise your rights, contact our Data Protection Officer at <a href="mailto:projects@barakadigitalhub.com">projects@barakadigitalhub.com</a>.</p>
              <div style={{ marginTop: 18 }}>
                <a href="/contact" className="button primary">Contact our team</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Privacy;
