
export const GUIDANCE_ITEMS = [
  // I. THE GLOBAL SYSTEM HUD
  {
    "id": "sys-online",
    "type": "interactive",
    "action_description": "System Status Indicator",
    "robot_sentence": "System Status: ONLINE. Connection verified via secure handshake."
  },
  {
    "id": "geo-coords",
    "type": "interactive",
    "action_description": "Physical Location Tracker",
    "robot_sentence": "Tracking Operator Location: Origin 31.34°N (Palestine) -> Current 25.35°N (Qatar)."
  },
  {
    "id": "sys-uptime",
    "type": "interactive",
    "action_description": "Life Duration Tracker",
    "robot_sentence": "Uptime Counter: This tracks Abed's total time alive since deployment (2008)."
  },
  {
    "id": "sys-energy",
    "type": "interactive",
    "action_description": "Energy Gauge",
    "robot_sentence": "Energy levels fluctuating. High CPU usage detected in the creative sector."
  },
  {
    "id": "sys-cpu",
    "type": "interactive",
    "action_description": "CPU/RAM Monitor",
    "robot_sentence": "Standard monitoring block. CPU and RAM usage are within nominal parameters."
  },
  {
    "id": "sys-identity",
    "type": "interactive",
    "action_description": "Identity Module",
    "robot_sentence": "Identity Verified: Abedalraheem Alagha. Student. Maker. Developer."
  },

  // II. NAVIGATION SPECIFICS
  {
    "id": "nav-intro",
    "type": "link",
    "action_description": "Navigation: Intro",
    "robot_sentence": "Return to the root directory. The Genesis Point."
  },
  {
    "id": "nav-about",
    "type": "link",
    "action_description": "Navigation: About",
    "robot_sentence": "Operator Profile. Click to access bio-data and terminal commands."
  },
  {
    "id": "nav-skills",
    "type": "link",
    "action_description": "Navigation: Skills",
    "robot_sentence": "The Arsenal. A complete breakdown of his technical capabilities."
  },
  {
    "id": "nav-journey",
    "type": "link",
    "action_description": "Navigation: Journey",
    "robot_sentence": "Temporal Logs. Tracing his path from Gaza to Doha."
  },
  {
    "id": "nav-works",
    "type": "link",
    "action_description": "Navigation: Works",
    "robot_sentence": "The Vault. Classified projects and engineering prototypes."
  },
  {
    "id": "nav-contact",
    "type": "link",
    "action_description": "Navigation: Contact",
    "robot_sentence": "Uplink Protocols. Establish communication with the operator."
  },

  // III. PROFILE IMAGE - UPDATED TO BE HUMBLE
  {
    "id": "profile-image",
    "type": "interactive",
    "action_description": "Operator Visual",
    "robot_sentence": "This is the maker. He's just a curious student trying to figure out how the world works. He builds with scrap because he believes potential is everywhere... even in junk."
  },
  {
    "id": "about-cv-download",
    "type": "button",
    "action_description": "Download CV",
    "robot_sentence": "Personnel File Detected. You can download his full Curriculum Vitae here for offline analysis."
  },

  // IV. THE SKILL MATRIX - CATEGORIES (Museum Expert Style)
  {
    "id": "skill-tree-title",
    "type": "interactive",
    "action_description": "Skill Tree",
    "robot_sentence": "The Knowledge Graph. Hover over the nodes to explore his technical proficiency."
  },
  {
    "id": "cat-dev",
    "type": "interactive",
    "action_description": "Category: Programming",
    "robot_sentence": "The Software Archive. Here lies the code logic driving his autonomous systems. Click to explore Python, C++, and Web protocols."
  },
  {
    "id": "cat-hardware",
    "type": "interactive",
    "action_description": "Category: Hardware",
    "robot_sentence": "The Hardware Armory. Physical computing components. Click to inspect his robotics, embedded systems, and 'Zombie' tech."
  },
  {
    "id": "cat-art",
    "type": "interactive",
    "action_description": "Category: Artistry",
    "robot_sentence": "The Creative Sector. Where engineering meets aesthetics. Click to view his professional Origami and Assemblage art."
  },
  {
    "id": "cat-research",
    "type": "interactive",
    "action_description": "Category: Research",
    "robot_sentence": "The Data Vault. His academic contributions. Click to read about his published papers and leadership roles."
  },

  // V. THE SKILL MATRIX - INNER SKILLS
  {
    "id": "skill-python",
    "type": "interactive",
    "action_description": "Skill: Python",
    "robot_sentence": "His primary engine. Used to code the 'brains' of Jetson Nano robots and YOLO vision systems."
  },
  {
    "id": "skill-cpp",
    "type": "interactive",
    "action_description": "Skill: C++",
    "robot_sentence": "The low-level interface. Powers the sensor fusion logic in custom Arduino and ESP32 hardware."
  },
  {
    "id": "skill-web",
    "type": "interactive",
    "action_description": "Skill: Web Development",
    "robot_sentence": "He architected this entire 3D site manually using React and Framer Motion—no templates."
  },
  {
    "id": "skill-linux",
    "type": "interactive",
    "action_description": "Skill: Linux & Hacking",
    "robot_sentence": "Automation and security. He's a regular competitor in CTF (Capture The Flag) events."
  },
  {
    "id": "skill-robotics",
    "type": "interactive",
    "action_description": "Skill: Robotics",
    "robot_sentence": "He breathes life into scrap. He's built everything from rovers made of e-waste to sight-reactive bots."
  },
  {
    "id": "skill-embedded",
    "type": "interactive",
    "action_description": "Skill: Embedded Systems",
    "robot_sentence": "His home lab is an ecosystem of custom IoT tools, ESP32s, and Raspberry Pis."
  },
  {
    "id": "skill-zombie", 
    "type": "interactive",
    "action_description": "Skill: Hardware Assembly",
    "robot_sentence": "The 'Zombie PC' specialist. He harvests dead laptops to create functional high-performance stations."
  },
  {
    "id": "skill-publication", 
    "type": "interactive",
    "action_description": "Achievement: Research Author",
    "robot_sentence": "He published a 28-page research study at QRDI on autonomous vehicle integration."
  },
  {
    "id": "skill-leadership", 
    "type": "interactive",
    "action_description": "Role: Team Lead",
    "robot_sentence": "He headed the School Science Research Team, mentoring peers in the art of scientific discovery."
  },
  {
    "id": "skill-origami",
    "type": "interactive",
    "action_description": "Skill: Origami",
    "robot_sentence": "100% Mastery. He understands complex 3D geometry through paper alone—no cuts, just folds."
  },
  {
    "id": "skill-assemblage",
    "type": "interactive",
    "action_description": "Skill: Assemblage Art",
    "robot_sentence": "Turning 'trash' into treasure. His scrap art turns motherboard pieces into gallery-ready sculptures."
  },

  // VI. THE PROJECT VAULT - DETAILED VIEW
  {
    "id": "proj-modal-active",
    "type": "interactive",
    "action_description": "Project Blueprint",
    "robot_sentence": "You are viewing the classified blueprint. This file contains the tech stack and operational history."
  },
  {
    "id": "proj-vault-btn",
    "type": "button",
    "action_description": "Open Project Vault",
    "robot_sentence": "This vault contains classified data. Click to reveal the full archive of his engineering projects."
  },
  // Specific Projects via Data Attribute
  {
    "id": "proj-portfolio",
    "type": "button",
    "action_description": "Project: Portfolio",
    "robot_sentence": "The immersive environment you're in right now. A showcase of front-end engineering."
  },
  {
    "id": "proj-zombie-pc",
    "type": "button",
    "action_description": "Project: Zombie PC",
    "robot_sentence": "A hardware resurrection. One motherboard, five dead laptops, one powerful machine."
  },
  {
    "id": "proj-rubber-ducky",
    "type": "button",
    "action_description": "Project: Rubber Ducky",
    "robot_sentence": "A keystroke injection tool for security testing. Don't worry, it's for ethical use."
  },
  {
    "id": "proj-scrap-robot",
    "type": "button",
    "action_description": "Project: Scrap Robot",
    "robot_sentence": "A fusion of physical hardware and aesthetic design—it’s technology as art."
  },
  {
    "id": "proj-self-driving",
    "type": "button",
    "action_description": "Project: Autonomous Car",
    "robot_sentence": "An autonomous rover project using computer vision to navigate the real world."
  },
  {
    "id": "proj-av-research",
    "type": "button",
    "action_description": "Project: Research Paper",
    "robot_sentence": "A deep dive into flipping LiDAR tech into Vision-based AI. 28 pages of raw logic."
  },

  // VII. IMPACT / HUMAN INTERFACE
  {
    "id": "imp-global",
    "type": "interactive",
    "action_description": "Impact: Global",
    "robot_sentence": "Adaptability Profile: Verified. He has operated in 4 different national systems."
  },
  {
    "id": "imp-research",
    "type": "interactive",
    "action_description": "Impact: Research",
    "robot_sentence": "Innovation Index: High. He chose to innovate with vision AI rather than rely on expensive LiDAR sensors."
  },
  {
    "id": "imp-uplink",
    "type": "interactive",
    "action_description": "Impact: Leadership",
    "robot_sentence": "Network Upload: He transmits knowledge to the next generation via mentorship programs."
  },

  // VIII. FABRICATION LAB
  {
    "id": "fab-origami",
    "type": "interactive",
    "action_description": "Fabrication: Origami",
    "robot_sentence": "Paper Architect: Professional Level. This model demonstrates pure mathematical folding."
  },
  {
    "id": "fab-hardware",
    "type": "interactive",
    "action_description": "Fabrication: Hardware",
    "robot_sentence": "This represents his soldering and welding lab. He designs his own circuits from scratch."
  },
  {
    "id": "fab-assemblage",
    "type": "interactive",
    "action_description": "Fabrication: Assemblage",
    "robot_sentence": "Behold the 'Mushroom & Scrap' aesthetic. It’s what happens when engineering meets recycling."
  },

  // IX. TERMINAL
  {
    "id": "terminal-main",
    "type": "input",
    "action_description": "Interactive Terminal",
    "robot_sentence": "The system's allowed lexicon. Try typing 'help' to see commands like 'hack', 'sudo', or 'matrix'."
  },

  // X. GENERAL
  {
    "id": "journey-init",
    "type": "button",
    "action_description": "Decrypt Timeline",
    "robot_sentence": "The 'System Timeline' section requires decryption. Click 'INITIALIZE' to reveal the historical logs."
  },

  // XI. TIMELINE ITEMS
  {
    "id": "timeline-item-0",
    "type": "interactive",
    "action_description": "Current Status",
    "robot_sentence": "Log Entry: Present Day. Studying Information Technology at UDST with a focus on AI."
  },
  {
    "id": "timeline-item-1",
    "type": "interactive",
    "action_description": "Education: UDST",
    "robot_sentence": "University of Doha for Science and Technology. The current training ground for his cybersecurity and AI skills."
  },
  {
    "id": "timeline-item-2",
    "type": "interactive",
    "action_description": "Experience: Maker",
    "robot_sentence": "2024 was the year of hardware. He built custom ESP32 controllers and laser communication systems."
  },
  {
    "id": "timeline-item-3",
    "type": "interactive",
    "action_description": "Education: Jassim Bin Hamad",
    "robot_sentence": "High School graduation. This is where he first joined research programs and prepared for university."
  },
  {
    "id": "timeline-item-4",
    "type": "interactive",
    "action_description": "Experience: Researcher",
    "robot_sentence": "The pivotal moment. He conducted research on autonomous vehicles for a sustainable future."
  },
  {
    "id": "timeline-item-5",
    "type": "interactive",
    "action_description": "Experience: Coding",
    "robot_sentence": "The intermediate phase. He mastered HTML, CSS, and JS, building his first portfolios."
  },
  {
    "id": "timeline-item-6",
    "type": "interactive",
    "action_description": "Education: Pearling Season",
    "robot_sentence": "A British curriculum environment. He navigated academic pressure while exploring tech."
  },
  {
    "id": "timeline-item-7",
    "type": "interactive",
    "action_description": "Experience: Python",
    "robot_sentence": "The beginning of code. He discovered Python and wrote his first scripts."
  },
  {
    "id": "timeline-item-8",
    "type": "interactive",
    "action_description": "Education: Global Academy",
    "robot_sentence": "Arrival in Qatar. He had to re-adapt to English education after years in Turkey."
  },
  {
    "id": "timeline-item-9",
    "type": "interactive",
    "action_description": "Experience: Origami",
    "robot_sentence": "The origin of his precision. He mastered paper folding before he mastered code."
  },
  {
    "id": "timeline-item-10",
    "type": "interactive",
    "action_description": "Education: Turkey",
    "robot_sentence": "Imam Khatib School. He learned Turkish and adapted to a completely new culture."
  },
  {
    "id": "timeline-item-11",
    "type": "interactive",
    "action_description": "Education: Palestine",
    "robot_sentence": "Alqarara Primary School. The foundation. Math, science, and the beginning of the journey."
  }
];
