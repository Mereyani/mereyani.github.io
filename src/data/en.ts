import type { Dict } from './types';

export default {
  name: 'Mohamed Mereyani',
  meta: {
    title: 'Mohamed Mereyani | Computer Engineer',
    description:
      'Computer engineer working on hospital information systems, databases and applied AI. M.Sc. student at Siirt University, with projects in medical image classification and AI tools.',
  },
  title: 'Computer Engineer',
  tagline:
    'I build healthcare software and deep learning models, from Oracle tables in a hospital information system to CNNs that classify X-rays.',
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    skills: 'Skills',
    contact: 'Contact',
  },
  about: [
    "I'm a computer engineer based in Turkey. I'm in the first year of a thesis-based M.Sc. in Computer Engineering at Siirt University, where I completed my B.Sc. as the top-ranked student in the Faculty of Engineering.",
    "For almost two years I worked at Sinerji Bilişim on Bizmed HBYS, a hospital information management system deployed across 80+ hospitals: developing features, modules and UI components in Delphi, resolving production bugs in modules such as Laboratory, Billing and Appointments, and extending the Oracle database with new tables, columns and PL/SQL functions while maintaining existing functions and stored procedures.",
    'Most of my own projects apply machine learning to real problems: convolutional networks for medical images and hand gestures, classical models on clinical data, and more recently AI tools: an offline speech-to-text desktop app and a Claude Code skill.',
    'In my M.Sc. I work on intrusion detection for IoT networks: TrustFed-TinyIDS, a detector trained on normal traffic only, with calibrated false alarms, federated training and a TinyML version for small devices. A journal manuscript is in preparation.',
  ],
  experience: [
    {
      period: '07/2024 - 04/2026',
      role: "Software & Database Specialist",
      org: 'Sinerji Bilişim (Bizmed)',
      where: "Hybrid",
      points: [
        "Developed new features, modules, and UI components in Delphi for Bizmed HBYS (Hospital Information Management System), an enterprise platform deployed across 80+ hospitals.",
        "Delivered hospital client requests and resolved production bugs across core clinical and administrative modules, including Laboratory, Billing, and Appointments.",
        "Extended the underlying Oracle database schema by adding new tables and columns to support newly implemented application features and hospital workflows.",
        "Developed new Oracle PL/SQL functions and maintained and updated existing PL/SQL functions and stored procedures to support backend business logic and client requirements.",
      ],
      tags: ['Delphi', 'Oracle', 'PL/SQL', 'SQL', 'HBYS'],
    },
  ],
  education: [
    {
      period: "02/2026 - Present",
      degree: "M.Sc. in Computer Engineering (thesis program)",
      org: "Siirt University, Institute of Science and Technology",
      notes: ["GPA 86.75 / 100"],
    },
    {
      period: "09/2021 - 06/2025",
      degree: "B.Sc. in Computer Engineering",
      org: "Siirt University",
      notes: ["First-ranked student in the Faculty of Engineering", "GPA 3.56 / 4.00"],
    },
  ],
  skills: [
    { id: 'ai', group: "AI & machine learning", items: ["Deep learning (CNN)", "Transfer learning (VGG16)", "Computer vision", "Federated learning", "TinyML (TFLite INT8)", "Anomaly detection (autoencoders)", "Conformal prediction", "Speech recognition (Whisper)", "TensorFlow", "Keras", "scikit-learn", "OpenCV"] },
    { id: 'data', group: "Data & scientific Python", items: ["NumPy", "Pandas", "SciPy", "Matplotlib"] },
    { id: 'databases', group: "Databases", items: ["Oracle", "PL/SQL (functions, stored procedures)", "SQL", "Database schema design", "PostgreSQL"] },
    { id: 'programming', group: "Programming", items: ["Python", "Delphi", "SQL", "C#", "JavaScript"] },
    { id: 'tools', group: "Systems & tools", items: ["Hospital Information Management Systems (HBYS)", "Git", "GitHub", "Arduino", "Claude Code"] },
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "Turkish", level: "Fluent" },
    { name: "English", level: "Intermediate (B1) – Technical documentation and academic writing" },
  ],
  research: [
    {
      title: 'TrustFed-TinyIDS: Conformal Three-Way Decisions, Federated Training and Host-Level Evidence Accumulation for Unseen and Sparse Attacks in IoT Networks',
      authors: 'Mohamed Mereyani',
      status: "Journal manuscript in preparation; code public on GitHub",
      year: '2026',
      url: 'https://github.com/Mereyani/TrustFed-TinyIDS',
      project: 'trustfed-tinyids',
    },
  ],
  domains: { medical: 'Medical imaging', clinical: 'Clinical data', agents: 'AI tools', hardware: 'Hardware & vision', security: 'IoT security' },
  cv: {
    label: 'CV',
    summary: {
      hybrid:
        "Computer engineer with almost two years of production experience in Delphi and Oracle PL/SQL on Bizmed HBYS, a hospital information management system deployed across 80+ hospitals, and applied machine learning research in computer vision and IoT security. First-ranked graduate of Siirt University's Faculty of Engineering, now in a thesis-based M.Sc. in Computer Engineering. Built an X-ray fracture classifier with 98.2% test accuracy and a federated, TinyML-ready intrusion detection framework for IoT networks (journal manuscript in preparation).",
      'ai-ml':
        "Computer engineer and M.Sc. researcher in applied machine learning: deep learning for medical imaging (VGG16 transfer learning, 98.2% test accuracy on X-ray fracture classification), federated learning, conformal prediction and TinyML for IoT intrusion detection (journal manuscript in preparation), and on-device speech recognition with Whisper. First-ranked graduate of Siirt University's Faculty of Engineering, with almost two years of production software experience on an enterprise hospital information system deployed across 80+ hospitals.",
      'software-db':
        "Software and database engineer with almost two years of production experience on Bizmed HBYS, an enterprise hospital information management system deployed across 80+ hospitals: Delphi features, modules and UI components, Oracle schema extensions, and PL/SQL functions and stored procedures. First-ranked graduate of Siirt University's Faculty of Engineering, now in a thesis-based M.Sc. in Computer Engineering, building Python desktop applications and developer tools.",
    },
    download: 'Download PDF',
    profile: 'Profile',
    location: "Türkiye",
    experience: 'Professional Experience',
    research: 'Research & Publications',
    references: 'References',
  },
  ui: {
    skip: 'Skip to content',
    sections: 'Sections',
    language: 'Language',
    languages: 'Languages',
    contactBody: 'The best way to reach me is by email.',
    email: 'Email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    code: 'Source code',
    notebook: 'Kaggle notebook',
    areas: 'Project areas',
    live: 'Live demo',
    video: 'Video',
    back: 'Back to home',
    role: 'My role',
    highlights: 'Key results',
    technologies: 'Technologies',
    year: 'Year',
    notFoundTitle: 'Page not found',
    notFoundBody: 'This page does not exist. It may have moved.',
    downloadCv: "Download CV (PDF)",
    cvBody: "One page, ATS-friendly. Pick a language.",
    viewCv: "View it online",
    area: "Area",
    allAreas: "All",
    research: "Research",
  },
} satisfies Dict;
