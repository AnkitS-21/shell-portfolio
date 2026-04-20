export const profile = {
  name: "Ankit Singh",
  handle: "ankit",
  host: "portfolio",
  title: "Software Developer · IIT Gandhinagar",
  phone: "+91 7387257752",
  email: "singh.ankit@iitgn.ac.in",
  linkedin: "linkedin.com/ankitsingh",
  github: "github.com/AnkitS-21",
};

export const about = [
  "Hi, I'm Ankit Singh — a developer who loves building real-world full-stack",
  "and systems projects. Currently pursuing my B.Tech at IIT Gandhinagar,",
  "majoring in Chemical Engineering with a Minor in Computer Science.",
  "",
  "I enjoy working across the stack — from low-level OS simulations in C++",
  "to real-time web apps with Next.js, and ML projects in Python.",
];

export const education = [
  {
    school: "Indian Institute of Technology (IIT), Gandhinagar",
    period: "Graduating May 2026",
    detail:
      "Major in Chemical Engineering, Minor in Computer Science · GPA 7.29 / 10.00",
    location: "Gandhinagar, Gujarat",
    coursework:
      "DSA (C++), Probability & Statistics, Machine Learning, Linear Algebra, Numerical Methods",
  },
];

export const experience = [
  {
    company: "ZipSoftwares",
    role: "Software Developer Intern",
    period: "May 2025 – Jul 2025",
    points: [
      "Built a cross-platform Hospital and Pharmacy Management App using Tauri (Rust) with MongoDB and IndexedDB for fast local retrieval and scheduled cloud sync.",
      "Implemented real-time doctor↔pharmacist communication via WebSockets for instant prescription sharing and appointment sync.",
      "Built secure auth with role-based access control and SMTP email verification; optimized inventory to handle 5,000+ medicine records at ~200ms query latency.",
    ],
  },
  {
    company: "IIT Gandhinagar",
    role: "Full-Stack Developer Intern",
    period: "Jun 2024 – Jul 2024",
    points: [
      "Developed a mobile spectroscopy application using React Native and Python for real-time spectral analysis.",
      "Implemented KDTree for color-to-wavelength mapping with OpenCV and Matplotlib for visualization.",
      "Optimized image processing algorithms, improving spectral data accuracy by 10%.",
    ],
  },
];

export const projects = [
  {
    name: "Operating System Simulation",
    stack: "C++ · OOP · Paging · LRU · Disk I/O",
    points: [
      "Simulated a multiprogramming OS with process creation, scheduling, disk I/O, and memory paging.",
      "Implemented PCBs, ready queues, zombie processes, and wait/fork/exit using OOP design.",
      "Designed an LRU page replacement algorithm for frame-level memory management.",
    ],
  },
  {
    name: "Real-Time Web Chat Application",
    stack: "Next.js · Node.js · MongoDB · Pusher · Cloudinary · NextAuth",
    points: [
      "Full-stack real-time chat with 1:1 and group conversations.",
      "Integrated Pusher for instant messaging and Cloudinary for media sharing.",
      "Secure auth with NextAuth and bcrypt.js; scalable backend with MongoDB + Mongoose.",
    ],
  },
  {
    name: "Human Activity Recognition",
    stack: "Python · Scikit-Learn · PCA · TSFEL",
    points: [
      "Built an HAR model on accelerometer data, achieving 90% classification accuracy.",
      "Used PCA for dimensionality reduction and TSFEL for time-series feature extraction.",
      "Optimized training pipeline for efficiency.",
    ],
  },
];

export const skills = {
  Languages: ["Python", "C++", "JavaScript", "Java"],
  Development: ["Next.js", "React", "Node.js", "Flask", "REST APIs"],
  "Tools & Frameworks": [
    "Scikit-learn", "TensorFlow", "NumPy", "Pandas", "OpenCV",
    "Git", "SQL", "Matplotlib", "Jupyter", "MATLAB/Simulink",
    "MongoDB Atlas", "Vercel", "Cloudinary", "Firebase",
  ],
};

export const achievements = [
  "Selected for the Samsung Fellowship — Cohort 6 of the ISWDP.",
  "Represented IIT Gandhinagar at Inter IIT Tech Meet 13.0, IIT Bombay (among 23 IITs).",
  "Awarded Yuva Unstoppable and Ministry Scholarships for academic excellence.",
  "Technical Coordinator at EII (E-Cell, IIT Gandhinagar) — led tech initiatives and mentored peers.",
];

export const socials = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { label: "GitHub", value: profile.github, href: `https://${profile.github}` },
  { label: "LinkedIn", value: profile.linkedin, href: `https://${profile.linkedin}` },
];
