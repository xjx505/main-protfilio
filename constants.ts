
import { TimelineItem, Project } from './types';

export const EXPERIENCES: TimelineItem[] = [
  {
    title: "Origami Artist",
    meta: "School Gallery",
    timeframe: "2021",
    description: "Started with simple models like cranes and boats. With regular practice, mastered the craft and opened an art gallery in school."
  },
  {
    title: "Beginner Programmer",
    meta: "Self-taught",
    timeframe: "2022",
    description: "Discovered programming languages. Started with Python and online lessons, quickly finding interest in hacking scripts."
  },
  {
    title: "Intermediate Programmer",
    meta: "High School Tech Stream",
    timeframe: "2022",
    description: "Joined the technology sector. Learned HTML, CSS, JS. Built several portfolio prototypes and explored wireless hacking and AI."
  },
  {
    title: "Researcher",
    meta: "School Program",
    timeframe: "2023",
    description: "Joined the school research program. Conducted research on autonomous vehicles for a sustainable future."
  },
  {
    title: "Maker & Programmer",
    meta: "Independent",
    timeframe: "2024",
    description: "Worked on Arduino and ESP32 projects using C++. Built a line follower, WiFi-controlled FPV car, and sound transfer using lasers."
  },
  {
    title: "IT Student",
    meta: "UDST",
    timeframe: "2025 - Present",
    description: "Pursuing a degree in Information Technology. Focusing on software development, cybersecurity, and AI."
  }
];

export const EDUCATION: TimelineItem[] = [
  {
    title: "Alqarara Primary School",
    meta: "Student",
    timeframe: "Aug 2013",
    description: "Focused on core subjects like math and science. Enjoyed sports and school events."
  },
  {
    title: "Imam Khatib Middle School",
    meta: "Student (Turkey)",
    timeframe: "Aug 2019",
    description: "Adapted to a new language and culture in Turkey. Improved communication skills."
  },
  {
    title: "Global Academy International",
    meta: "Student (Qatar)",
    timeframe: "Aug 2021",
    description: "Moved to Qatar. Re-adapted to English medium education after Turkish schooling."
  },
  {
    title: "Pearling Season International",
    meta: "Student",
    timeframe: "Aug 2022",
    description: "Navigated academic pressures and social dynamics in a British curriculum environment."
  },
  {
    title: "Jassim Bin Hamad",
    meta: "Student",
    timeframe: "Aug 2023 - June 2025",
    description: "Excelled academically, joined research programs, and prepared for university."
  },
  {
    title: "UDST",
    meta: "IT Undergraduate",
    timeframe: "Sep 2025 - Present",
    description: "Studying Information Technology, specializing in cybersecurity and AI."
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    category: 'Web Design',
    image: 'https://i.ibb.co/603Zn2Pf/Gemini-Generated-Image-u4f6dcu4f6dcu4f6.png',
    description: 'You are seeing it now. A modern, responsive portfolio built to showcase my skills and journey.',
    tags: ['React', 'Tailwind', 'AI Integration']
  },
  {
    id: 'zombie-pc',
    title: 'Zombie PC',
    category: 'Recycling',
    image: 'https://i.ibb.co/Kcf01mLy/Hailuo-Image-I-want-you-to-make-the-photo-l-457311008041922563.jpg',
    description: 'Built from five non-working laptop parts scavenged from e-waste. It runs Windows and functions remarkably well for a "zombie".',
    tags: ['Hardware', 'Recycling']
  },
  {
    id: 'rubber-ducky',
    title: 'USB Rubber Ducky',
    category: 'Hacking',
    image: 'https://i.ibb.co/Ng2Wg2pv/Hailuo-Image-Make-the-image-higher-quality-457313469410504710.jpg',
    description: 'A DIY version of the famous penetration testing tool. Created using standard USB hardware to execute keystroke injection scripts.',
    tags: ['Hacking', 'Hardware']
  },
  {
    id: 'scrap-robot',
    title: 'Scrap Robot Art',
    category: 'Art & Recycling',
    image: 'https://i.ibb.co/NgmGrJ5Z/Hailuo-Image-This-image-I-took-with-my-phon-457294626151645186.jpg',
    description: 'Assemblage art made from e-waste. It features a mechanism that turns its head when its eyes are covered.',
    tags: ['Art', 'Robotics', 'Arduino']
  },
  {
    id: 'self-driving',
    title: 'Self-Driving RC Car',
    category: 'AI & Robotics',
    image: 'https://i.ibb.co/G3RBR5XG/Hailuo-Image-Want-you-to-reproduce-the-pict-457315293744009224.jpg',
    description: 'Autonomous vehicle prototype using Jetson Nano, LiDAR, and Python. Supported by UDST research grant.',
    tags: ['Python', 'AI', 'Jetson Nano']
  },
  {
    id: 'av-research',
    title: 'AV Research Paper',
    category: 'Research',
    image: 'https://images.unsplash.com/photo-1614064641938-3e85294370c7?q=80&w=800',
    description: 'Research on integrating autonomous vehicles into Qatar National Vision 2030 for sustainable urban mobility.',
    tags: ['Research', 'Sustainability'],
    link: 'https://qatareducation-my.sharepoint.com/:w:/g/personal/a_alagha1807_education_qa/EX8RNSewERZPhgj9g4QDk3QBfuUQHYavsLzkR_iahqLlXg?e=gqm96M'
  }
];

export const SKILLS = [
  "Creativity",
  "Problem Solving",
  "Critical Thinking",
  "Computer Literacy",
  "Adaptability"
];

export const TECH_STACK = [
  { icon: "💻", name: "HTML/CSS/JS" },
  { icon: "🐍", name: "Python" },
  { icon: "⚙️", name: "C++" },
  { icon: "🔧", name: "Arduino/ESP32" },
  { icon: "🤖", name: "AI/ML" },
  { icon: "🔒", name: "Cybersecurity" }
];
