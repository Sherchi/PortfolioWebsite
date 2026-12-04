export const mastersResearch = {
  name: "OTA-Sentinel",
  thesisTitle:
    "Lightweight Static File Analysis for Pre-Installation Anomaly Screening in Automotive OTA Updates",
  summary:
    "I built a lightweight framework to screen files inside automotive software updates before installation. It complements signatures and integrity checks by asking whether an accepted update's contents look normal for the target software environment.",
  context:
    "The work focuses on Linux-based in-vehicle infotainment systems and Android Automotive OS, where labelled examples of malicious OTA updates are scarce.",
  thesisHref: "/liao_darwin_msc_2026_thesis.pdf",
  supervisor: "Marwa A. Elsayed",
  approaches: [
    {
      label: "Static analysis",
      description:
        "File size, entropy, byte histograms, and byte 3-gram representations extracted without executing update files.",
    },
    {
      label: "Anomaly detection",
      description:
        "Classical, generative, and domain-adaptive models trained on legitimate update contents.",
    },
    {
      label: "Evaluation",
      description:
        "Malware, controlled file modifications, cross-domain transfer, limited-support adaptation, and computational cost.",
    },
  ],
  takeaway:
    "Detection performance depends on the OTA environment and anomaly prevalence. Cross-domain transfer and rare-anomaly settings remain important limitations.",
};

export type ResearchPaper = {
  id: string;
  year: string;
  shortVenue: string;
  venue: string;
  title: string;
  authors: string;
  summary: string;
  href: string;
  linkLabel: string;
};

export const researchPapers: ResearchPaper[] = [
  {
    id: "domain-adaptive-screening",
    year: "2026",
    shortVenue: "CASCON",
    venue:
      "36th IEEE International Conference on Collaborative Advances in Software and Computing",
    title:
      "Domain-Adaptive Static Anomaly Screening for In-Vehicle Infotainment OTA Updates",
    authors: "Darwin Liao and Marwa A. Elsayed",
    summary:
      "Examines static anomaly screening across Linux-based infotainment and Android Automotive software, including cross-domain transfer and adaptation with limited benign support data.",
    href: "https://conf.researchr.org/track/cascon-2026/cascontechnical-papers2026",
    linkLabel: "Conference listing",
  },
  {
    id: "otarmor",
    year: "2025",
    shortVenue: "CSNet",
    venue: "9th Cyber Security in Networking Conference",
    title:
      "OTArmor: Securing Automotive Over-the-Air Updates Against Malware Using Generative Modeling",
    authors: "Darwin Liao and Marwa A. Elsayed",
    summary:
      "Introduces a variational-autoencoder approach to malware screening for infotainment updates. The model learns from real benign OTA files and is evaluated against PCA and Isolation Forest.",
    href: "https://doi.org/10.1109/CSNet67572.2025.11288195",
    linkLabel: "Read the paper",
  },
];

export const undergraduateResearch = {
  title: "AI University Knowledge Retrieval System",
  summary:
    "An undergraduate retrieval-augmented generation (RAG) prototype for answering questions using university information. I worked on preparing the source material, comparing retrieval methods, and evaluating the generated answers.",
  context:
    "The prototype was later developed into Western University's main RAG system.",
  technologies:
    "Python / PostgreSQL / OpenAI API / Google Vertex AI / BeautifulSoup",
  repositoryHref: "https://github.com/Sherchi/CS4490",
  metrics: [
    { value: "2,000+", label: "Webpages cleaned" },
    { value: "4", label: "Retrieval approaches" },
    { value: "15", label: "Test questions" },
    { value: "10", label: "Reviewers" },
  ],
  work: [
    {
      title: "Prepared the information",
      description:
        "Cleaned university webpages and stored document content, metadata, and generated tags in PostgreSQL.",
    },
    {
      title: "Compared retrieval methods",
      description:
        "Implemented and compared LLM-generated tagging, OpenAI embeddings, Word2Vec, and Vertex AI embeddings.",
    },
    {
      title: "Evaluated the answers",
      description:
        "Measured answer accuracy and response times, gathered reviewer feedback, and repeated evaluations to investigate inconsistent outputs and incorrect answers.",
    },
  ],
};
