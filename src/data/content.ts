// ---------------------------------------------------------------------------
// All site content lives here. Edit this file to update the site — the
// components only handle layout. Facts sourced from the CV (July 2026) and
// the M.Sc. thesis (Aug 2026).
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
    "I work full-time as an automation engineer at EFLA Consulting Engineers, where I've been since 2022 (part-time during my master's): commissioning manager for a major automation expansion at Keflavík International Airport, SCADA/BMS delivery in Honeywell EBI, and digital twins in Autodesk Tandem. At Ceto Innovation, a DTU-based startup, I built a machine-learning predictive maintenance system for district heating that predicted a real pipe failure in the field.",
    "I hold an M.Sc. in Computer Science and Engineering from DTU, focused on distributed real-time systems, embedded/IoT, and machine learning. For my thesis, David Domingo Hansson and I rebuilt HoloLens-style AR maintenance guidance on a Raspberry Pi 5 with a Hailo-8 accelerator. Off the clock: former national champion in cyclocross (2019) and member of Iceland's national cycling team, 2017–2019.",
  ],
  facts: [
    { label: "Base", value: "Copenhagen, DK" },
    { label: "Now", value: "Automation Engineer at EFLA" },
    { label: "Origin", value: "Reykjavík, IS" },
    { label: "Degrees", value: "B.Sc. EE + B.Sc. CS (UI), M.Sc. CS&E (DTU)" },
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
    blurb: "Engineering consultancy delivering automation, BMS, SCADA, and operational systems. Full-time, with a part-time stretch during the M.Sc.",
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
    period: "Spring 2026",
    title: "Teaching Assistant",
    organization: "Technical University of Denmark",
    blurb: "Course: Distributed Real-Time Systems — timing, communication, concurrency, reliability, and distributed software.",
    details: ["Supported students in their projects."],
    tags: ["Real-time systems", "Distributed systems"],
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
  link?: { label: string; href: string };
  figure?: Media;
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
  visual?: "district-heating" | "digital-twin";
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
    title: "Low-Power AR for On\u2011site Drone Maintenance",
    context: "M.Sc. thesis · DTU × AR Comply",
    period: "2026",
    summary:
      "HoloLens-style AR maintenance guidance rebuilt on a Raspberry Pi 5 with a Hailo-8 accelerator: marker-based localisation, anchored instruction overlays, on-device component detection, and offline smart instructions, for about €200–250 in parts instead of a €3,500 headset.",
    highlights: [
      "Detector at 93.4% mAP50 and 93 FPS on-device; the full loop runs at 29.4 FPS at full resolution on the Pi.",
      "A moderate mix of real and synthetic training data beat both real-only and synthetic-heavy training.",
      "Built with David Domingo Hansson, in collaboration with AR Comply (ARC XR ApS).",
    ],
    tags: ["Raspberry Pi 5", "Hailo-8", "OpenCV / ArUco", "YOLOv8n", "BlenderProc", "AR"],
    featured: true,
    media: {
      src: "/ar-build.jpg",
      width: 2204,
      height: 900,
      alt: "Three photos: a red enclosure being 3D printed, the printed parts next to a bare Raspberry Pi, and the assembled unit with its camera on a mast",
      caption: "Building the hardware: printing the enclosure, the parts next to a bare Pi, and the finished unit with its camera mast.",
    },
    caseStudy: {
      role: "M.Sc. thesis with David Domingo Hansson · DTU Compute, in collaboration with AR Comply (ARC XR ApS) · 5 months, 2026",
      sections: [
        {
          heading: "The question",
          body: "AR guidance for maintenance and assembly mostly runs on headsets like the Microsoft HoloLens 2: expensive, closed, and hard to run offline. AR Comply had a HoloLens-based guidance system for drone maintenance. Could its core capabilities run on an affordable, open, low-power board instead, with nothing leaving the local network?",
        },
        {
          heading: "What we built",
          body: "A complete prototype on a Raspberry Pi 5 with a Hailo-8 AI accelerator, covering three capabilities: 3D localisation, AR visualisation, and smart instruction logic.",
          points: [
            "Localisation with ArUco markers and solvePnP pose estimation, chosen over SLAM because SLAM would eat most of the Pi's compute.",
            "A video-based AR overlay with anchored instruction panels, component labels, and assembly guidance, kept steady with smoothing, temporal validation, and distance-aware detail: the full panel up close, a small indicator from across the room.",
            "Component recognition with a YOLOv8n detector compiled for the Hailo-8, trained on hand-annotated real images plus synthetic images rendered with BlenderProc from CAD models and 3D scans.",
            "A rule-based instruction layer that reads the maintenance state from the camera, with a vision-language model on the local network for hints. No cloud.",
            "Hands-free control: hold the crosshair on a marker while a ring fills to move to the next step.",
          ],
        },
        {
          heading: "The hardware",
          points: [
            "Raspberry Pi 5, Hailo-8 AI HAT+, and a camera on a fixed mast, in a 3D-printed enclosure we designed and printed.",
            "About 5–10 W in total and roughly €200–250 in parts, against about €3,500 for a HoloLens 2.",
          ],
        },
        {
          heading: "Results",
          points: [
            "The deployed detector reached 93.4% mAP50 at 93 frames per second on the device.",
            "Training on three synthetic images per real one beat both real-only and synthetic-heavy training. That was the project's clearest quantitative finding.",
            "With localisation, detection, and rendering running together, the whole loop runs at 29.4 FPS at full resolution.",
            "Distance estimates within about 17 mm at the 0.5–1 m working range, and under 4% error out to 2 m.",
            "The complete fetch-and-assemble workflow was validated through rounds of user testing with AR Comply.",
          ],
        },
        {
          heading: "A workflow, not just a demo",
          body: "The thesis also lays out a repeatable route from any physical object to a working AR maintenance system. Where no CAD model exists, a structured-light 3D scan works as the source of synthetic training data. We applied it to two different drones, a fixed-wing drone shell and a modular quadcopter.",
        },
        {
          heading: "What's left",
          body: "The HoloLens capability set isn't tied to the HoloLens. The remaining gap to a shippable product is mostly form factor, detector robustness, and how many procedures it supports.",
        },
      ],
    },
  },
  {
    slug: "digital-twin",
    title: "Live Digital Twin for Keflavík Airport's New Offices",
    context: "EFLA Consulting Engineers × Isavia",
    period: "2026",
    summary:
      "A pilot digital twin in Autodesk Tandem for Isavia's new offices in Keflavík Airport's terminal: the BIM model linked to live data from the Honeywell EBI building management system, so temperature, air quality, and airflow show up room by room.",
    highlights: [
      "Per-zone streams for temperature, CO₂, airflow, setpoints, and heating and cooling signals, tied to rooms and equipment in the 3D model.",
      "Led development and deployment, building on the SCADA/BMS and BACnet/IP work I do day to day at EFLA.",
      "Presented with Sverrir Jónsson (Isavia) and Sævar Örn Pálsson at BIM Ísland's BIM Skapalón event.",
    ],
    tags: ["Autodesk Tandem", "Digital twin", "BIM", "BMS data", "IoT"],
    featured: true,
    visual: "digital-twin",
    media: {
      src: "/tandem-twin.jpg",
      width: 1800,
      height: 872,
      alt: "Autodesk Tandem 3D view of an L-shaped office floor, each room coloured by its live temperature from about 19.8 to 23.3 °C, with sensor markers in the rooms",
      caption: "The twin in Autodesk Tandem, live: each room coloured by its current temperature from the building management system.",
    },
    caseStudy: {
      role: "Building control systems specialist at EFLA Consulting Engineers · Pilot for Isavia, with Sverrir Jónsson (Isavia) and Sævar Örn Pálsson (EFLA)",
      sections: [
        {
          heading: "The problem",
          body: "When a building is handed over, much of the design and construction information gets lost, and the 3D model and the building management system end up as separate worlds. The model knows where every room and piece of equipment is; the BMS knows what every sensor reads right now. Neither tells the whole story on its own.",
        },
        {
          heading: "What we built",
          body: "A pilot for Isavia's new offices on the fourth floor of the terminal's east wing: a contained space to learn fast and shape requirements for the projects that follow. In scope: ventilation, heating, and cooling, and the temperature and air quality they produce.",
          points: [
            "The BIM model of the rooms and systems, with IDs and properties, as the context.",
            "Readings from the Honeywell EBI building management system and its controllers, exposed through a web service as ID, value, and timestamp.",
            "A data-connection layer that transforms the readings and maps each one to the right ID, so every stream lands on the right room or piece of equipment.",
            "Per-zone streams for airflow in and out, CO₂, temperature, setpoint, and heating and cooling signals, with history and a heatmap across the floor.",
            "Tandem is for overview. Control stays in the building management system.",
            "I led development and deployment.",
          ],
          figure: {
            src: "/tandem-zone.jpg",
            width: 1323,
            height: 1090,
            alt: "Top-down Tandem view of the office floor as a temperature heatmap, with a card for Zone 47 showing airflow in 50 L/s, airflow out 83 L/s, CO2 549.40 ppm, cooling signal 0%, heating signal 0%, setpoint 22 °C and temperature 22.7 °C, each updated 3 minutes ago",
            caption: "One zone up close: airflow in and out, CO₂, setpoint, temperature, and heating and cooling signals, each a few minutes old.",
          },
        },
        {
          heading: "What we learned",
          points: [
            "Start with the use, not the technology. Pick one question operations needs answered, like where a deviation is and which equipment needs a look.",
            "Keep the data trustworthy: the same IDs in the model and the measurement points, and clear ownership of updates when equipment or rooms change.",
            "Tandem supports the maintenance processes. It doesn't replace them.",
          ],
        },
        {
          heading: "Why it matters",
          points: [
            "Operators get one place to see indoor conditions in the context of the rooms and systems that cause them, and a visual status that can speed up finding faults.",
            "The BIM model from construction becomes a working operations tool instead of being dropped at handover, and daily use keeps it corrected and up to date.",
            "The pilot is there to settle the questions that matter before scaling: what BIM must carry, what data to fetch and how often, where it's hosted and who controls access, and who maintains the connections and mapping.",
          ],
        },
        {
          heading: "Talking about it",
          body: "Sverrir Jónsson from Isavia, Sævar Örn Pálsson, and I presented the pilot at the first BIM Skapalón event, run by BIM Ísland with EFLA and Isavia in September 2026: from BIM to a live operations model, and what models and data need to meet to stay useful to facility operators over the long term.",
          link: {
            label: "EFLA's write-up of the talk (in Icelandic)",
            href: "https://www.efla.is/frettir-og-blogg/stafraenir-tviburar-geta-breytt-rekstri-mannvirkja",
          },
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
    period: "Sep 2024 — Aug 2026",
    title: "M.Sc. Computer Science and Engineering",
    organization: "Technical University of Denmark, Kongens Lyngby",
    details: [
      "Focus: software engineering, distributed and real-time systems, machine learning, data security, IoT, and systems connected to hardware.",
      "Thesis: Low-Power Augmented Reality for On-site Drone Maintenance, with AR Comply.",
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
