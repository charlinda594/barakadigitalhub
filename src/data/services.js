const SERVICES = [
  {
    id: "ai-data-services",
    icon: "🤖",
    title: "AI Data Services",
    highlight: "Reliable data for training models",
    desc: "We deliver high-quality datasets for computer vision, language, and audio applications:",
    items: [
      "Computer Vision Annotation: bounding boxes, segmentation, pose estimation, image classification, 3D point cloud annotation, video tracking",
      "Language AI / NLP: NER, sentiment & intent labeling, text classification, QA generation, dialogue annotation, document review",
      "Audio & Speech Processing: transcription, speaker diarization, audio tagging, phonetic annotation, keyword spotting, captioning, transcription QA"
    ],
  },
  {
    id: "hitl",
    icon: "🧠",
    title: "Human-in-the-Loop AI",
    highlight: "Safer model review and evaluation",
    desc: "We support AI teams with human review and evaluation processes that improve model reliability and trust:",
    items: [
      "LLM Training & RLHF: preference ranking, instruction evaluation, response quality assessment, hallucination review, prompt refinement",
      "Model Output Review: accuracy, safety, tone, policy compliance, benchmark dataset creation, data auditing",
      "Content Moderation: text, image, and video review, harm classification, multi-category policy enforcement"
    ],
  },
  {
    id: "localization",
    icon: "🌐",
    title: "Localization & Multilingual AI",
    highlight: "Dubbing, translation, and cultural adaptation for regional language ecosystems",
    desc: "We help teams adapt content and datasets for multilingual markets with linguistically grounded QA:",
    items: [
      "Video & audio dubbing: Swahili, Kikuyu, Dholuo, and more",
      "Subtitle translation & localization: culturally adapted captioning and timing review",
      "Multilingual dataset annotation & QA: language-aware labeling and reviewer checks",
      "Cultural & linguistic adaptation review: contextual consistency for market-specific content",
      "Low-resource language transcription: support for underserved language workflows",
      "Translation quality benchmarking: evaluation against consistency, tone, and accuracy targets"
    ],
  },
  {
    id: "healthcare",
    icon: "🏥",
    title: "Healthcare & Medical Claims Processing",
    highlight: "Faster compliance workflows",
    desc: "We provide PHI-aware processing pipelines and expert review for healthcare datasets and claims operations:",
    items: [
      "Clinical data annotation: ICD coding, structured extraction, clinical entity tagging",
      "Claims intake & adjudication: validation, eligibility checks, exception routing and resolution",
      "PHI-safe handling: role-based access, encryption, and audit trails for healthcare compliance",
      "Regulatory-ready reporting: secure retention and audit logs for payer and provider requirements"
    ],
  },
  {
    id: "finance",
    icon: "🧾",
    title: "Finance — KYC & Invoice Verification",
    highlight: "Faster compliance workflows",
    desc: "End-to-end financial document workflows for compliance and accuracy in payments and onboarding:",
    items: [
      "KYC & identity checks: ID parsing, document verification, PEP and sanctions screening",
      "Invoice verification: PO matching, line-item reconciliation, duplicate detection and exception handling",
      "Secure processing: encrypted handling of financial records and access controls",
      "Compliance & audit support: traceable logs and reporting for regulatory reviews"
    ],
  },
  {
    id: "data-collection",
    icon: "🗂️",
    title: "Data Collection & Sourcing",
    highlight: "Better data collection at the right scale",
    desc: "We support data acquisition programs that need reliable capture and defensible governance:",
    items: [
      "Crowdsourced image, audio & video capture: scalable collection for model readiness",
      "Field data collection campaigns: managed outreach and in-country execution",
      "Synthetic data generation: augmentation for training and robustness testing",
      "Survey & structured data collection: organized, high-quality data gathering",
      "Web & public dataset sourcing: collection aligned with project requirements",
      "Data licensing & consent management: compliance support for lawful data operations"
    ],
  },
  {
    id: "cctv",
    icon: "📹",
    title: "Live CCTV Monitoring",
    highlight: "Quicker incident awareness and response",
    desc: "Our monitoring workflows support sites, facilities, and high-value assets with disciplined review and reporting:",
    items: [
      "24/7 Live Monitoring: continuous surveillance oversight for commercial, residential, and operational spaces",
      "Incident Triage: motion-based review, event tagging, and audit-friendly incident logs",
      "Escalation & Reporting: rapid communication to security teams with structured status updates"
    ],
  },
  {
    id: "bpo",
    icon: "📊",
    title: "BPO & Back-Office",
    highlight: "More dependable back-office execution",
    desc: "We deliver structured execution for research, data entry, support, and virtual assistance:",
    items: [
      "Data Entry & Processing: high-volume entry, document extraction, form completion, CRM updates",
      "Research & Virtual Assistance: web research, lead generation, competitive analysis, administrative operations",
      "Customer & Email Support: ticket triage, query handling, escalation management, response drafting"
    ],
  }
];

export default SERVICES;
