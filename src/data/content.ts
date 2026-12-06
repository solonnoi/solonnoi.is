// ---------------------------------------------------------------------------
// All site content lives here. Edit this file to update the site — the
// components only handle layout. Facts sourced from the CV (July 2026).
// ---------------------------------------------------------------------------

export const site = {
  name: "Sólon Nói Sindrason",
  shortName: "Sólon Nói",
  role: "Software & Automation Engineer",
  location: "Copenhagen, Denmark",
  email: "solonnoi@gmail.com",
  phoneIS: "+354 865 6564",
  phoneDK: "+45 91 72 78 36",
  linkedin: "https://www.linkedin.com/in/solonnoi/",
  github: "https://github.com/solonnoi",
  cvPath: "/CV_en.pdf",
  domain: "solonnoi.is",
};

// Root-relative so the same links work from the case-study pages.
export const navigation = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  headline: "I build practical software and embedded systems for the physical world.",
  sub: "Automation, SCADA, predictive maintenance, edge AI, AR, and IoT — software that runs against real infrastructure: airports, district heating networks, buildings, and low-power devices in the field.",
  ticker: [
    "industrial automation",
    "SCADA / BMS",
    "commissioning",
    "predictive maintenance",
    "edge object detection",
    "AR for maintenance",
    "embedded & IoT",
    "digital twins",
  ],
};

export const about = {
  paragraphs: [
    "I'm an Icelandic engineer based in Copenhagen with a combined background in electrical engineering and computer science. I like systems you can walk up to and touch: airport automation, district heating pipes, sensors on walls, cameras on Raspberry Pis. Most of my work sits on the boundary between software and the physical world.",
    "At EFLA Consulting Engineers I've worked as an automation engineer since 2022 — full-time for two years, part-time since starting my master's — commissioning manager for a major automation expansion at Keflavík International Airport, SCADA/BMS delivery in Honeywell EBI, and digital twins in Autodesk Tandem. At Ceto Innovation, a DTU-based startup, I built a machine-learning predictive maintenance system for district heating that predicted a real pipe failure in the field.",
    "I'm currently completing an M.Sc. in Computer Science and Engineering at DTU, focused on distributed real-time systems, embedded/IoT, and machine learning. My thesis is a low-power AR and computer vision system for industrial maintenance. Off the clock: former national champion in cyclocross (2019) and member of Iceland's national cycling team, 2017–2019.",
  ],
  facts: [
    { label: "Base", value: "Copenhagen, DK" },
    { label: "Availability", value: "Finishing my M.Sc. in August 2026 — open to roles" },
    { label: "Origin", value: "Reykjavík, IS" },
    { label: "Degrees", value: "B.Sc. EE + B.Sc. CS, M.Sc. in progress (DTU)" },
    { label: "Languages", value: "Icelandic (native), English (C2), Danish (B1), German (A2)" },
    { label: "Off-duty", value: "Cyclocross national champion 2019" },
  ],
};

export type ExperienceItem = {
  period: string;
  title: string;
  organization: string;
  blurb: string;
  details: string[];
  tags: string[];
  current?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    period: "May 2022 — Present",
    title: "Automation Engineer",
    organization: "EFLA Consulting Engineers · Iceland",
    blurb: "Engineering consultancy delivering automation, BMS, SCADA, and operational systems. Full-time until 2024, part-time alongside the M.Sc. since.",
    details: [
      "Commissioning manager for a major automation system expansion at Keflavík International Airport — testing, documentation, troubleshooting, reliability checks, coordination, and system handover.",
      "Designed, configured, and deployed SCADA/BMS solutions in Honeywell EBI for real-time monitoring and control of building infrastructure.",
      "Worked with networked sensors, controllers, alarms, and BACnet/IP-oriented integrations in production environments.",
      "Integrated live building and sensor data into Autodesk Tandem digital twins, connecting OT data streams with 3D infrastructure models.",
      "Customer-facing delivery: technical documentation, validation, fault finding, and practical problem solving across software and electrical domains.",
    ],
    tags: ["Honeywell EBI", "SCADA/BMS", "BACnet/IP", "Commissioning", "Autodesk Tandem"],
    current: true,
  },
  {
    period: "Feb 2026 — Present",
    title: "Teaching Assistant",
    organization: "Technical University of Denmark",
    blurb: "Course: Distributed Real-Time Systems — timing, communication, concurrency, reliability, and distributed software.",
    details: ["Main responsibility is supporting students in their projects."],
    tags: ["Real-time systems", "Distributed systems"],
    current: true,
  },
  {
    period: "Feb 2025 — Jan 2026",
    title: "Partner & Software Engineer",
    organization: "Ceto Innovation · Copenhagen",
    blurb: "DTU-based startup focused on predictive maintenance for district heating infrastructure.",
    details: [
      "Built and deployed a machine-learning-based predictive maintenance system for district heating networks.",
      "Developed an end-to-end time-series data pipeline: ingestion, processing, model training, validation, benchmarking, and deployment.",
      "Successfully predicted a real-world district heating pipe failure during field deployment with FORS in Roskilde, across a 324 km network.",
      "Handled both hands-on engineering and the practical startup work needed to move the product forward.",
    ],
    tags: ["Python", "PyTorch", "Time series", "Anomaly detection"],
  },
  {
    period: "Spring 2022",
    title: "Teaching Assistant",
    organization: "University of Iceland",
    blurb: "Course: Analysis and Design of Digital Circuits — theory, digital logic, and practical exercises.",
    details: ["Supported students in coursework and projects."],
    tags: ["Digital logic"],
  },
];

export type Media = {
  src: string;
  alt: string;
  /** Intrinsic size, so the page reserves the space before the image loads. */
  width: number;
  height: number;
  caption?: string;
};

export type CaseStudySection = {
  heading: string;
  body?: string;
  points?: string[];
};

export type CaseStudy = {
  role: string;
  sections: CaseStudySection[];
};

export type Project = {
  /** Set together with caseStudy: the page lives at /work/<slug>. */
  slug?: string;
  title: string;
  context: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
  /** An animated schematic shown with a featured project. */
  visual?: "district-heating";
  /** A real screenshot or photo of the thing. */
  media?: Media;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "district-heating",
    title: "Predictive Maintenance for District Heating",
    context: "Ceto Innovation",
    period: "2025 — 2026",
    summary:
      "An ML system that watches district heating networks and flags failures before they happen. Deployed in the field with FORS in Roskilde across a 324 km network.",
    highlights: [
      "Predicted a real-world pipe failure during field deployment — not a benchmark, an actual pipe.",
      "End-to-end pipeline: ingestion, processing, training, validation, benchmarking, deployment.",
      "Built for production decision support with real infrastructure data.",
    ],
    tags: ["Python", "PyTorch", "Time series", "Anomaly detection", "Docker"],
    featured: true,
    visual: "district-heating",
    media: {
      src: "/ceto.png",
      width: 1491,
      height: 1233,
      alt: "Heat network monitoring map of a district heating network, each pipe coloured by its condition from excellent to critical",
      caption: "The monitoring view: every pipe segment in the network, coloured by condition.",
    },
    caseStudy: {
      role: "Partner & Software Engineer at Ceto Innovation, a DTU-based startup · Feb 2025 – Jan 2026",
      sections: [
        {
          heading: "The problem",
          body: "A district heating network is hundreds of kilometres of buried pipe. The goal was a system that watches the network and flags pipes that are likely to fail before they do, so the utility can act first.",
        },
        {
          heading: "What I built",
          body: "A machine-learning predictive maintenance system and the time-series pipeline behind it, end to end.",
          points: [
            "Ingestion and processing of the network's time-series data.",
            "Model training, validation, and benchmarking in Python and PyTorch, built around anomaly detection.",
            "Deployment for production decision support on real infrastructure data.",
          ],
        },
        {
          heading: "What happened",
          points: [
            "Deployed in the field with FORS in Roskilde, across a 324 km network.",
            "During that deployment it predicted a real pipe failure. Not a benchmark: an actual pipe.",
          ],
        },
        {
          heading: "My part",
          body: "Both the hands-on engineering and the practical startup work needed to move the product forward.",
        },
      ],
    },
  },
  {
    slug: "ar-maintenance",
    title: "AR & Computer Vision for Industrial Maintenance",
    context: "M.Sc. thesis · DTU",
    period: "2026",
    summary:
      "A low-power augmented-reality and computer vision system for on-site industrial maintenance: localisation, mapping, and aligning sensor data with spatial models under real edge-device constraints.",
    highlights: [
      "Explores whether low-power AR headsets can support maintenance using onboard sensing and computation.",
      "OpenCV-based vision pipeline designed around tight power and compute budgets.",
    ],
    tags: ["AR", "OpenCV", "Computer vision", "Edge devices", "Localisation"],
    featured: true,
    caseStudy: {
      role: "M.Sc. thesis, Computer Science and Engineering · Technical University of Denmark · 2026",
      sections: [
        {
          heading: "The question",
          body: "Can a low-power AR headset support on-site industrial maintenance using only its own onboard sensing and computation?",
        },
        {
          heading: "What it has to do",
          points: [
            "Localise itself and map the space it is in.",
            "Align sensor data with spatial models of the site, so the right information shows up in the right place.",
            "Do all of that under real edge-device constraints: tight power and compute budgets.",
          ],
        },
        {
          heading: "How",
          body: "An OpenCV-based computer vision pipeline designed around those power and compute budgets from the start, rather than trimmed down afterwards.",
        },
      ],
    },
  },
  {
    title: "WiFi Sensing Demo",
    context: "Hackathon team project",
    period: "2026 — in progress",
    summary:
      "Detecting people in a room from the way their bodies disturb WiFi signals, shown in a 3D view of the room. Built with a team on ESP32 boards and a Raspberry Pi 5.",
    highlights: [
      "Started with motion detection in a single room; the goal is to locate the people in it.",
      "Real measurements only: no simulated or faked data in the demo.",
    ],
    tags: ["ESP32", "WiFi CSI", "Raspberry Pi 5", "3D visualisation"],
  },
  {
    title: "Zapier Integration for Abler",
    context: "Contract work · Abler",
    period: "2026",
    summary:
      "A private Zapier integration for Abler, the Icelandic sports-club management platform, so clubs can push registrations, members, invoices and services into the rest of their tools without writing code.",
    highlights: [
      "Rebuilt the integration with the Zapier CLI in Node.js: polling triggers, searches and actions on Abler's REST API.",
      "Fixed a client Zap that failed for clubs with more than ten services by replacing per-service lookups with one bounded request.",
      "Mailchimp member sync that only uses each member's own email, deduplicated, and never a guardian's.",
      "Test-first: local test suites, clean Zapier validation and read-only live checks against a test club before each release.",
    ],
    tags: ["Node.js", "Zapier Platform", "REST / OpenAPI", "Mailchimp", "Testing"],
  },
  {
    title: "Edge Object Detection on Raspberry Pi + Hailo-8",
    context: "DTU project work",
    period: "2025",
    summary:
      "YOLO object detection exported to ONNX and deployed on Raspberry Pi with Hailo-8 acceleration for low-power edge inference.",
    highlights: [
      "Full path from model to device: training, ONNX export, deployment, Linux tooling.",
      "Hailo-8 acceleration for real-time inference within a low-power envelope.",
    ],
    tags: ["YOLO", "ONNX", "Raspberry Pi", "Hailo-8", "Linux"],
  },
  {
    title: "Keflavík Airport Automation Expansion",
    context: "EFLA Consulting Engineers",
    period: "2022 — present",
    summary:
      "Commissioning manager for a major automation system expansion at Keflavík International Airport, and delivery of the SCADA/BMS system in Honeywell EBI — including updates to the existing operational environment.",
    highlights: [
      "Responsible for testing, documentation, troubleshooting, reliability checks, and system handover.",
      "Live infrastructure: coordination across multiple systems, stakeholders, and an operating airport.",
    ],
    tags: ["Honeywell EBI", "SCADA/BMS", "Commissioning", "BACnet/IP"],
    media: {
      src: "/kef2.jpg",
      width: 620,
      height: 289,
      alt: "Aerial view of the terminal at Keflavík International Airport with aircraft at the gates",
    },
  },
  {
    title: "Autodesk Tandem Digital Twin",
    context: "EFLA Consulting Engineers",
    period: "2022 — present",
    summary:
      "Led development and deployment of an IoT-based digital twin that connects 3D building models with real-time operational data instead of treating them as separate systems.",
    highlights: [
      "OT data streams wired into 3D infrastructure models and asset structures.",
      "Work at the boundary between software, infrastructure, and building operations.",
    ],
    tags: ["Autodesk Tandem", "Digital twin", "IoT", "OT data"],
  },
  {
    title: "Senior Homecare IoT Prototype",
    context: "TUM exchange project",
    period: "2025",
    summary:
      "A privacy-aware home monitoring prototype for senior care: ESP32 nodes with PIR, door, and DHT22 sensors, BLE proximity checks, deep sleep for battery life, and a Raspberry Pi coordinator.",
    highlights: [
      "ESP-IDF + FreeRTOS firmware with MQTT over Wi-Fi and local event storage.",
      "Low-power design: deep sleep cycles and event-driven wake-ups.",
    ],
    tags: ["ESP32", "ESP-IDF", "FreeRTOS", "MQTT", "BLE", "Raspberry Pi"],
  },
  {
    title: "Matarspor / Eldar",
    context: "EFLA Consulting Engineers",
    period: "2022 —",
    summary:
      "Helped create and deliver Matarspor (now Eldar), a kitchen gadget built to reduce food waste — a shipped product, with the application written in Angular.js.",
    highlights: [
      "Software tied directly to a physical product, not an internal prototype.",
      "Practical software/hardware crossover beyond infrastructure projects.",
    ],
    tags: ["Angular.js", "Product delivery", "IoT"],
  },
];

export type EducationItem = {
  period: string;
  title: string;
  organization: string;
  details: string[];
};

export const education: EducationItem[] = [
  {
    period: "Sep 2024 — Aug 2026 (expected)",
    title: "M.Sc. Computer Science and Engineering",
    organization: "Technical University of Denmark, Kongens Lyngby",
    details: [
      "Focus: software engineering, distributed and real-time systems, machine learning, data security, IoT, and systems connected to hardware.",
      "Thesis: low-power AR and computer vision system for industrial maintenance.",
      "Average grade: 10.88 / 12.0 on the Danish 7-point scale.",
    ],
  },
  {
    period: "Exchange semester",
    title: "M.Sc. Informatics (exchange)",
    organization: "Technical University of Munich",
    details: [
      "Completed as part of the DTU master's programme, focused on machine learning and IoT.",
      "Built the senior homecare IoT prototype (ESP32, FreeRTOS, MQTT) during this semester.",
    ],
  },
  {
    period: "Aug 2019 — May 2023",
    title: "B.Sc. Electrical Engineering + B.Sc. Computer Science",
    organization: "University of Iceland, Reykjavík",
    details: [
      "Two parallel degrees: EE with a specialisation in computer engineering, embedded systems, circuits, control systems, and digital systems; CS focused on software engineering, algorithms, and systems.",
      "Average grades: 8.35 / 10.0 (EE), 8.82 / 10.0 (CS).",
    ],
  },
];

export const skillGroups = [
  {
    title: "Automation & OT",
    items: ["SCADA", "BMS", "Honeywell EBI", "BACnet/IP", "Autodesk Tandem", "PLC programming", "Commissioning", "Alarms & monitoring", "System handover"],
  },
  {
    title: "Programming",
    items: ["Python", "Java", "C", "C++", "JavaScript", "Angular.js", "Matlab", "Node.js / TypeScript (basic)", "Go (basic)"],
  },
  {
    title: "Infrastructure & Backend",
    items: ["Linux", "Docker", "REST APIs", "MQTT", "Time-series pipelines", "Testing", "Documentation", "Troubleshooting"],
  },
  {
    title: "IoT & Embedded",
    items: ["ESP32", "ESP-IDF", "FreeRTOS", "Raspberry Pi", "Sensor networks", "Low-power design", "UDP streaming", "Edge inference"],
  },
  {
    title: "ML & Data",
    items: ["PyTorch", "OpenCV", "YOLO", "ONNX", "Predictive maintenance", "Anomaly detection", "Operational validation"],
  },
  {
    title: "Practice",
    items: ["Technical ownership", "Customer communication", "Cross-disciplinary engineering", "Reliability mindset"],
  },
];
