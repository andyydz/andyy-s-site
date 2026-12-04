// Single source of truth for all portfolio content.
// Update copy here — layout/design code reads from this file.

export const profile = {
  name: "Andrew Vinston D'Souza",
  alias: "Andyy",
  handle: "andyydz",
  title: "SOC Analyst (L1) | Cybersecurity & Blue Team",
  subtitle:
    "Foundational lab practice: security monitoring, alert analysis, Linux and networking, Wazuh detection validation and File Integrity Monitoring, Python alert parsing, investigation practice, and continued SIEM / blue-team learning.",
  email: "andyydz57@gmail.com",
  links: {
    github: "https://github.com/andyydz",
    linkedin: "https://www.linkedin.com/in/andrew-vinston-d-souza-41699330a/",
    tryhackme: "https://tryhackme.com/p/andyydz57",
    reddit: "https://www.reddit.com/user/RavenGhost6767/",
    resume: "/documents/resume",
  },
  about: `I'm a final-year BCA student pursuing entry-level SOC Analyst (L1) opportunities. My experience is self-directed and lab-based: I practice security monitoring and alert analysis with Wazuh, validate File Integrity Monitoring and detection rules in controlled tests, and document investigation evidence. I also built a Python tool for processing exported Wazuh alert data. My foundations include Linux and networking, with continued SIEM and blue-team learning through TryHackMe. I have not worked in a production SOC.`,

  // Manual — TryHackMe has no stable public API. Last checked November 2, 2026.
  stats: [
    { label: "GLOBAL RANK", display: "Top 4%" },
    { label: "HIGHEST STREAK", value: 78, suffix: " days" },
  ] as Array<{ label: string; display?: string; value?: number; suffix?: string; note?: string }>,
  statsUpdated: "November 2, 2026",

  // Looping progress log — milestone descriptions only (no invented hashes,
  // dates, test runs or current streak counts).
  logLines: [
    "[LOG] SENTINEL SOC Lab — documentation, FIM validation and detection engineering updates",
    "[LOG] Python SOC Automation Engine — schema v1.2 and triage improvements · SOC Portfolio visual and interaction refinements",
    "[LOG] TryHackMe learning progress · 78-day highest streak · continued SOC Level 1 learning and lab validation",
    "[LOG] Google Cybersecurity Professional Certificate — COMPLETED · Cisco Network Defense — COMPLETED",
  ],

  notableRooms: [
    "Nmap",
    "Wireshark",
    "TCPDump",
    "Hydra",
    "John the Ripper",
    "Snort (IDS Fundamentals)",
    "Firewall Fundamentals",
    "Hashing Basics",
    "SIEM Introduction",
    "Digital Forensics Fundamentals",
    "OWASP Top 10",
    "Web Application Basics",
    "Greenholt v2 (phishing investigation)",
  ],

  skillGroups: [
    {
      name: "Security & Networking Foundations",
      items: [
        "Threat Detection",
        "Incident Response & Triage",
        "File Integrity Monitoring (FIM)",
        "Log Analysis & Normalization",
        "MITRE ATT&CK Mapping",
        "Network Security",
        "Networking Fundamentals",
        "Web Application Security",
        "OWASP Top 10",
        "Phishing Analysis",
        "Digital Forensics Fundamentals",
        "SIEM Concepts",
        "Risk Assessment",
        "Governance & Regulation",
      ],
    },
    {
      name: "Tools - Labs & Exercises",
      items: [
        "Wazuh (SIEM / XDR)",
        "Splunk",
        "Elastic Stack",
        "Wireshark",
        "Nmap",
        "TCPDump",
        "Snort",
        "Burp Suite",
        "CyberChef",
        "Kali Linux",
        "VirtualBox Lab (10.10.10.0/24)",
        "Cisco Packet Tracer",
      ],
    },
    {
      name: "Programming & Technical Foundations",
      items: [
        "Python (CLI & pytest)",
        "Linux (Ubuntu / Kali)",
        "SQL / MariaDB",
        "Java (JDBC)",
        "Git",
        "GitHub",
        "HTML",
        "CSS",
        "Bootstrap",
        "Virtualization",
      ],
    },
    {
      name: "Active Focus & Completed Milestones",
      items: [
        "Google Cybersecurity Certificate (Completed)",
        "Cisco Network Defense (Completed)",
        "TryHackMe SOC Level 1 Path",
        "Detection Engineering & Sysmon Replay",
        "Python SOC Automation & Triage",
      ],
    },
  ],

  featuredProjects: [
    {
      name: "Sentinel SOC Lab",
      repo: "https://github.com/andyydz/Sentinel-SOC-Lab",
      status: "Ongoing Development / Validation",
      description:
        "An evidence-driven virtual SOC lab built on Wazuh, an Ubuntu endpoint, Kali Linux and an isolated VirtualBox network, used to validate detection rules, investigate events and document limitations.",
      problem:
        "Detection rules should not be assumed to work. They need an evidence-driven security monitoring and detection engineering environment where rules can be validated against controlled activity, events can be investigated, and noise, scope exclusions and gaps can be documented.",
      approach:
        "An isolated VirtualBox lab network (10.10.10.0/24) with a Wazuh v4.14.8 manager, an Ubuntu endpoint (10.10.10.40) and Kali Linux (10.10.10.20). Investigation cases:",
      approachPoints: [
        "CASE-001 — File Integrity Monitoring: Wazuh FIM rules 100002–100004 for file modification, creation and deletion; Tracker3/Nautilus noise tuning; documented scope and exclusions.",
        "CASE-002 — Windows Sysmon replay: rules 100100–100140; three benign svchost events suppressed at Level 0; 7/7 attack rules firing at Levels 8–14. Replay-based testing, not live Windows endpoint monitoring.",
        "CASE-003 — SSH brute-force escalation: rules 100200 and 100201 for escalation detection, triaged with a Python CLI workflow.",
        "CASE-004 — Mutation and evasion: Finding #24, an ordinal bypass of rule 100112, and /var/tmp/ staging outside the monitored scope; the detection gaps and their implications are documented.",
      ],
      outcome:
        "CASE-001 through CASE-004 are closed investigations with documented evidence and findings, covering detection validation, noise tuning, investigation workflow and evidence-driven analysis, including the identified evasion and coverage limitations. The lab does not claim comprehensive endpoint coverage or automated containment.",
      next: "Planned work:",
      nextPoints: [
        "v0.11 reconciliation.",
        "Further regression testing.",
        "Broader detection coverage.",
        "Additional validation of detection exclusions and scope boundaries.",
      ],
    },
    {
      name: "Python SOC Automation Engine",
      repo: "https://github.com/andyydz/python-soc-automation",
      status: "Ongoing Development",
      description:
        "A standalone Python 3.10+ CLI that turns exported Wazuh alerts into standardized, investigation-ready records and triage reports. File-based processing only; no live Wazuh connection.",
      problem:
        "Manually processing exported security alerts is slow and inconsistent: useful investigation details have to be extracted from nested alert data, and triage reports are hard to keep consistent from one alert or batch to the next.",
      approach:
        "A standalone Python 3.10+ CLI (entry point soc_automation.cli:main) with zero runtime dependencies that processes exported Wazuh alerts into a standardized output schema v1.2. Capabilities:",
      approachPoints: [
        "Single-file alert processing.",
        "Batch triage.",
        "JSON array support.",
        "Individual JSON object support.",
        "NDJSON support.",
        "UTC timestamp normalization.",
        "Optional SHA-256 verification.",
        "Local rule and severity enrichment.",
        "MITRE ATT&CK enrichment.",
        "Seven custom Sysmon rule mappings.",
        "FIM and Sysmon artifact extraction.",
        "Markdown and JSON triage reports.",
        "Structured investigation generation.",
      ],
      outcome:
        "As documented in the repository, the test suite contains 16 test modules with 154 top-level pytest test functions. The tool provides consistent alert processing, structured investigation output, repeatable batch triage and evidence-oriented reporting.",
      next: "Documented boundaries:",
      nextPoints: [
        "File-based processing only.",
        "No live Wazuh API connection.",
        "No real-time monitoring.",
        "No autonomous containment.",
        "No cross-event correlation engine.",
        "A separate project from SENTINEL, with file-based compatibility rather than live integration.",
      ],
    },
    {
      name: "Security Incident & Asset Tracker",
      repo: "https://github.com/andyydz/security-incident-asset-tracker",
      status: "",
      description:
        "A console-based Java, JDBC, and MariaDB application for managing IT assets and recording security incidents.",
      problem:
        "Keeping track of IT assets and associated security incidents requires structured records and reliable relationships between assets and incident reports.",
      approach:
        "Developed a Java console application using JDBC and MariaDB. Implemented asset management and incident-record operations with database relationships and structured data access.",
      outcome:
        "Created an application supporting asset creation, viewing, updating, and deletion, together with incident logging, severity classification, and incident-status tracking.",
      next: "Improve input validation, strengthen reporting and filtering, expand test coverage, and explore a more user-friendly interface.",
    },
    {
      name: "Bank Secure Network",
      repo: "https://github.com/andyydz/bank-secure-network",
      status: "",
      description:
        "A Cisco Packet Tracer networking project demonstrating segmented network design using VLANs, routing, and access-control concepts.",
      problem:
        "A banking-style network requires logical separation of departments and services to reduce unnecessary communication and support controlled network access.",
      approach:
        "Designed four VLANs and router-on-a-stick inter-VLAN routing in Cisco Packet Tracer, with centralized DHCP/DNS configuration and ACL restrictions for selected traffic. Documented tests include an Employee-to-Admin blocked ping and an increasing ACL deny counter.",
      outcome:
        "The topology, routing, services, and selected ACLs are documented. Employee-to-Admin blocking has documented test evidence; ATM ACL restrictions remain untested, and several DHCP, DNS, and service paths have no end-to-end verification.",
      next: "Test the remaining ATM restrictions and unverified connectivity paths, then document evidence for each result.",
    },
    {
      name: "SOC Portfolio",
      repo: "https://github.com/andyydz/SOC-Portfolio",
      status: "Learning Portfolio",
      description:
        "A repository documenting hands-on SOC learning and practical projects, including Wazuh, Splunk, ELK, Windows event analysis, and blue-team investigations.",
      problem:
        "SOC learning benefits from a traceable record of practical exercises, investigations, and project evidence.",
      approach:
        "Organized project work and learning documentation across security monitoring, incident investigations, detection engineering, and security tools.",
      outcome:
        "The repository contains separate write-ups and project areas; it is a learning portfolio rather than evidence of production SOC employment.",
      next: "Continue adding hands-on exercises and investigation write-ups as they are completed and supported by evidence.",
    },
  ],

  projects: [
    {
      name: "Cybersecurity-Writeups",
      repo: "https://github.com/andyydz/Cybersecurity-Writeups",
      description:
        "TryHackMe writeups on Linux, Windows, SOC workflows, and cybersecurity fundamentals.",
      tags: ["TryHackMe", "Writeups", "Linux", "Windows"],
    },
    {
      name: "Cisco-Network-Defence",
      repo: "https://github.com/andyydz/Cisco-Network-Defence",
      description:
        "Notes, labs, and Packet Tracer exercises from the Cisco Networking Academy Network Defense course.",
      tags: ["Cisco", "Packet Tracer", "Network Defense"],
    },
  ],

  certifications: [
    {
      name: "Pre Security — Learning Path",
      issuer: "TryHackMe",
      date: "May 2026",
      slug: "pre-security",
    },
    {
      name: "Cyber Security 101 — Learning Path",
      issuer: "TryHackMe",
      date: "Jul 2026",
      slug: "cyber-security-101",
    },
    {
      name: "Network Defense — Course Completion",
      issuer: "Cisco Networking Academy",
      date: "Nov 2026",
      slug: "network-defense",
    },
  ],
  // Status board shown under the credential cards. No invented badge URLs or credential IDs.
  credentialStatus: [
    { name: "Google Cybersecurity Professional Certificate", status: "Completed" },
    { name: "Cisco Network Defense", status: "Completed" },
    { name: "TryHackMe SOC Level 1", status: "In Progress" },
    { name: "SENTINEL SOC Lab", status: "Ongoing Development / Validation" },
    { name: "Python SOC Automation", status: "Ongoing Development" },
  ],

  credly: {
    url: "https://www.credly.com/users/andyy-dz",
    badges: ["AWS Educate — Getting Started with Networking", "Cisco — Network Defense"],
  },

  recommendationLetter: {
    slug: "recommendation-letter",
    title: "Letter of Recommendation",
    author: "Jovita Monis",
    role: "Technical Support Engineer · Tier III",
    org: "UnifyCX",
  },

  experience: [
    {
      role: "Independent Cybersecurity Learning & Labs",
      org: "Self-directed practice · TryHackMe SOC Level 1 & Blue Team paths",
      period: "Feb 2026 – Present",
      points: [
        "Practicing SOC workflows via SOC Level 1, Pre Security, and Blue Team paths.",
        "Phishing email analysis, network traffic inspection, threat intel correlation.",
        "Building the Sentinel SOC lab: Wazuh monitoring, File Integrity Monitoring, and documented investigation cases.",
      ],
    },
  ],

  volunteering: [
    {
      role: "Gaming Volunteer — Aloysian Fest 2026",
      org: "St. Aloysius (Deemed to be University), Mangaluru",
      period: "Aug 2026",
      points: [
        "Volunteered at Aloysian Fest 2026, supporting gaming-event operations and gaining practical exposure to network infrastructure.",
        "Assisted with the streaming setup and observed network configuration and troubleshooting involving routers and switches.",
        "Shadowed the System Administrator and gained exposure to server racks, patch panels and physical network cabling.",
        "Performed basic Linux connectivity diagnostics, including IP and route checks.",
      ],
    },
    {
      role: "Technical Volunteer",
      org: "CODESPRINT National-Level Hackathon, St. Aloysius",
      period: "Jan 2026",
      points: [
        "Technical coordination and participant support.",
        "Implemented a bridge-based network fix during the event.",
      ],
    },
  ],

  // TODO: fill in the professor's full name.
  testimonial: {
    quote:
      "I've had the pleasure of teaching Andrew during his BCA program at St. Aloysius. He consistently stood out — not just academically, but for his proactive approach to learning and technology, and his strong problem-solving skills in inter-college hackathons. He collaborates effectively under pressure and thinks on his feet. I highly recommend him for any technical roles or projects he pursues.",
    author: "Rishal Noronha",
    role: "Assistant Professor, St. Aloysius (Deemed to be University), Mangaluru",
    placeholder: false,
  },
  peerTestimonial: {
    quote:
      "Andrew is a dedicated and curious cybersecurity enthusiast with a strong passion for learning and developing his skills. As a classmate, I’ve seen his commitment to cybersecurity and continuous improvement. I’m confident he’ll be a great asset to any cybersecurity team.",
    author: "Prajwal V Raghavendra",
    role: "Classmate / Peer",
    title:
      "Computer Science Student | Aspiring DevOps Engineer | Backend Development & AI Enthusiast | Seeking Internship",
  },
};

export type Profile = typeof profile;
