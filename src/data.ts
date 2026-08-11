export interface Skill {
  name: string;
}

export const orbSkills: string[] = [
  'Flutter',
  'Dart',
  'Python',
  'FastAPI',
  'Firebase',
  'HTML/CSS',
  'Raspberry Pi',
  'ESP32',
  'BLE',
  'C/C++',
  'MongoDB',
  'PostgreSQL',
  'SQL',
  'Linux',
  'TCP/IP',
  'Git',
  'Docker (Basics)',
  'Azure (Basics)',
  'OpenCV',
  'YOLOv10',
  'Generative AI',
  'WordPress',
];

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Mobile & Web',
    icon: 'Smartphone',
    skills: ['Flutter', 'Dart', 'Firebase', 'HTML/CSS', 'WordPress'],
  },
  {
    title: 'IoT & Embedded',
    icon: 'Cpu',
    skills: ['Raspberry Pi', 'ESP32', 'BLE', 'C/C++', 'Python'],
  },
  {
    title: 'AI & Vision',
    icon: 'Eye',
    skills: ['OpenCV', 'YOLOv10', 'Generative AI'],
  },
  {
    title: 'Systems & Cloud',
    icon: 'Server',
    skills: ['FastAPI', 'MongoDB', 'PostgreSQL', 'SQL', 'Linux', 'TCP/IP', 'Git', 'Docker (Basics)', 'Azure (Basics)'],
  },
];

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  flow: string[];
  mediaType: 'video-horizontal' | 'video-vertical' | 'image';
  mediaLabel: string;
  mediaPath: string;
}

export const projects: Project[] = [
  {
    id: 'driveway',
    title: 'Driveway',
    subtitle: 'Intelligent Private-Access Surveillance — Final Year Project @ ARK IT Systems',
    description:
      'Architected and developed an end-to-end IoT surveillance platform connecting a Raspberry Pi edge device, a FastAPI backend, and a Flutter mobile application. The system provides live video monitoring, real-time vehicle detection using YOLOv10, configurable detection zones, remote arm/disarm controls, biometric authentication, and instant incident notifications with timestamped image evidence.',
    stack: ['Raspberry Pi', 'Python', 'FastAPI', 'WebSockets', 'YOLOv10', 'OpenCV', 'Flutter', 'Bluetooth'],
    flow: ['Raspberry Pi', 'FastAPI + YOLOv10', 'Flutter App'],
    mediaType: 'video-horizontal',
    mediaLabel: 'Driveway demo preview',
    mediaPath: 'https://docs.google.com/uc?export=download&id=1kp2pGSblMzvy4xC7jvnLzvWNFLdticlq',
  },
  {
    id: 'valence',
    title: 'Valence',
    subtitle: 'AI-Powered Fitness Coaching Platform — Personal Project',
    description:
      'Built an end-to-end B2B2C fitness coaching platform connecting coaches and clients through real-time progress tracking, personalized coaching workflows, and AI-assisted features. Designed as a scalable cross-platform application with role-based experiences, live cloud synchronization, and production-grade architecture.',
    stack: ['Flutter', 'Firebase', 'Gemini 1.5 Flash', 'Firestore'],
    flow: [],
    mediaType: 'video-horizontal',
    mediaLabel: 'Valence AI demo preview',
    mediaPath: 'https://docs.google.com/uc?export=download&id=1nSWt4oP4HBlCe5VNSG5vXbUvg8ou4D2s',
  },
];

export interface TimelineItem {
  role: string;
  company: string;
  period: string;
  description: string;
  type: 'work' | 'education';
}

export const timeline: TimelineItem[] = [
  {
    role: 'Mobile & IoT Engineer',
    company: 'ARK IT Systems',
    period: 'Feb 2026 – June 2026',
    description:
      'Built Driveway, an end-to-end IoT surveillance platform integrating a Raspberry Pi edge device, a FastAPI backend, and a Flutter mobile application. Developed the complete system, including real-time video streaming, AI-powered vehicle detection, remote monitoring and control, and instant user notifications.',
    type: 'work',
  },
  {
    role: 'Mobile Developer Intern',
    company: 'ARK IT Systems',
    period: 'June 2025 – August 2025',
    description:
      'Developed the Smile Club patient portal in Flutter, delivering responsive interfaces integrated with REST APIs, biometric authentication, real-time messaging, secure file uploads, and medical record management.',
    type: 'work',
  },
  {
    role: "Bachelor's in Computer Engineering",
    company: 'Faculty of Sciences of Tunis (FST)',
    period: '2023 – 2026',
    description:
      'Specialized in Embedded Systems & Internet of Things, with coursework spanning embedded systems, computer networks, software engineering, mobile development, and cloud-based applications.',
    type: 'education',
  },
];

export const languages = [
  { name: 'Arabic', level: 'Native', proficiency: 100 },
  { name: 'English', level: 'Fluent', proficiency: 90 },
  { name: 'French', level: 'Advanced', proficiency: 85 },
];

export const profile = {
  name: 'Yassine Dsouli',
  title: 'Software Engineer',
  location: 'Tunis, Tunisia',
  summary:
    'Building mobile, backend, and IoT solutions that turn ideas into reliable products.',
  email: 'yassinedsouli00@gmail.com',
  github: 'https://github.com/dsouli00',
  linkedin: 'https://www.linkedin.com/in/yassine-dsouli',
};
