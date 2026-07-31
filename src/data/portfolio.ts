export type Category = 'software' | '3d' | 'video';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  categoryLabel: string;
  description: string;
  image: string;
  tags: string[];
  role: string;
  year: string;
  links: { label: string; href: string; icon: 'external' | 'github' }[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'encryption-platform',
    title: 'Encryption Platform',
    subtitle: 'Secure message & file encryption',
    category: 'software',
    categoryLabel: 'Software',
    description:
      'A web application that lets users securely encrypt and decrypt messages and files end-to-end, with a focus on usability — security that feels effortless.',
    image: 'https://images.pexels.com/photos/30885763/pexels-photo-30885763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['React', 'Node.js', 'Sql', 'Cryptography'],
    role: 'Full-Stack Developer',
    year: '2023',
    links: [],
    featured: true,
    status: 'coming_soon',
  },
  {
    id: 'tutoring-platform',
    title: 'Tutoring Platform',
    subtitle: 'Online learning management system',
    category: 'software',
    categoryLabel: 'Software',
    description:
      'An interactive platform for managing online learning — built to scale from a single tutor to a full team of tutors and learners.',
    image: 'https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['React', 'REST APIs', 'Tailwind'],
    role: 'Frontend Developer',
    year: '2025',
    links: [],
    featured: true,
    status: 'coming_soon',
  },

  {
    id: 'chromatic-forms',
    title: 'Chromatic Forms',
    subtitle: 'Geometric render series',
    category: '3d',
    categoryLabel: '3D & Animation',
    description:
      'A series of bold, geometric renders exploring color theory and soft-body dynamics — each frame a standalone piece of digital art.',
    image: 'https://images.pexels.com/photos/29376745/pexels-photo-29376745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Blender', 'Rendering', 'Color', 'physics', 'camera'],
    role: '3D Artist',
    year: '2025',
    links: [
    ],
    status: 'coming_soon',
  },

  {
    id: 'studio-sessions',
    title: 'Studio Sessions',
    subtitle: 'Music video — live performance',
    category: 'video',
    categoryLabel: 'Video & Film',
    description:
      'A live studio performance film for an independent artist — multi-camera setup, atmospheric lighting, and a grade that feels intimate and raw.',
    image: 'https://images.pexels.com/photos/34516665/pexels-photo-34516665.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Editing', 'Direction'],
    role: 'Editor',
    year: '2025',
    links: [],
    status: 'coming_soon',
  },
];

export interface SkillGroup {
  title: string;
  icon: 'code' | 'cube' | 'video';
  accent: 'cyan' | 'amber' | 'rose';
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Software Development',
    icon: 'code',
    accent: 'cyan',
    skills: [
      'React.js',
      'HTML & CSS',
      'Tailwind CSS',
      'Express.js',
      'Sql',
      'REST APIs',
      'Git & GitHub',
    ],
  },
  {
    title: '3D & Animation',
    icon: 'cube',
    accent: 'amber',
    skills: [
      'Blender',
      '3D Modeling',
      'Animation',
      'Rendering',
      'VFX',
    ],
  },
  {
    title: 'Film & Video',
    icon: 'video',
    accent: 'rose',
    skills: [
      'Video Direction',
      'Video Editing',
    ],
  },
];

export interface Service {
  title: string;
  icon: 'code' | 'cube' | 'video';
  accent: 'cyan' | 'amber' | 'rose';
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    title: 'Web Development',
    icon: 'code',
    accent: 'cyan',
    description:
      'Responsive, interactive websites and web applications built with modern technology — fast, accessible, and a joy to use.',
    features: ['Marketing sites', 'Web applications', 'Interactive UI', 'API integration'],
  },
  {
    title: '3D & Animation',
    icon: 'cube',
    accent: 'amber',
    description:
      '3D visuals, animations, and digital environments — from product renders to fully cinematic animated sequences.',
    features: ['3D modeling', 'Animation', 'Product renders', 'Motion graphics'],
  },
  {
    title: 'Video & Visual Storytelling',
    icon: 'video',
    accent: 'rose',
    description:
      'Concept to final cut — cinematography, directing, and editing that turn an idea into a story people feel.',
    features: ['Direction', 'Video editing'],
  },
];

export interface TimelineItem {
  year: string;
  title: string;
  org: string;
  description: string;
  type: 'work' | 'milestone';
}

export const timeline: TimelineItem[] = [

  {
    year: '2025-2026',
    title: 'Frontend & Backend Development',
    org: 'School',
    description:
      'Learned reactjs and expressjs with axois.',
    type: 'work',
  },
  {
    year: '2024-2025',
    title: 'Database & Backend Development',
    org: 'School',
    description:
      'Learned database design, API development and Sql.',
    type: 'milestone',
  },
  {
    year: '2023-2024',
    title: 'Began Software Development',
    org: 'School',
    description:
      'Learned web development with html and css, graphics design, ui/ux and project requirement analysis.',
    type: 'milestone',
  },
];

export interface ProcessStep {
  phase: string;
  label: string;
  description: string;
}

export const softwareProcess: ProcessStep[] = [
  { phase: '01', label: 'Problem', description: 'Understand the real problem before writing a line of code.' },
  { phase: '02', label: 'Solution', description: 'Shape the approach — architecture, data flow, and edge cases.' },
  { phase: '03', label: 'Build', description: 'Develop with clean, maintainable, well-tested code.' },
  { phase: '04', label: 'Ship', description: 'Deploy, monitor, and iterate based on real usage.' },
];

export const animationProcess: ProcessStep[] = [
  { phase: '01', label: 'Concept', description: 'Define the idea, mood, and visual language.' },
  { phase: '02', label: 'Model', description: 'Build and texture the 3D world and its subjects.' },
  { phase: '03', label: 'Animate', description: 'Rig, block, and refine movement and timing.' },
  { phase: '04', label: 'Render', description: 'Light, render, and grade the final cinematic frame.' },
];

export const socials = [
  { label: 'GitHub', href: 'https://www.bing.com/ck/a?!&&p=e1524b0dbd119007a388eb09bdcdcf8d354430ad21e10f82609926841c153fc6JmltdHM9MTc4NTQ1NjAwMA&ptn=3&ver=2&hsh=4&fclid=2cea9375-cc1b-63b9-0193-8666cd3862ad&psq=mugengana+kelly+dickson+git+hub&u=a1aHR0cHM6Ly9naXRodWIuY29tLzFrZWxseS1kaWNrc29uLzFrZWxseS1kaWNrc29u', icon: 'github' as const },
  { label: 'LinkedIn', href: 'https://rw.linkedin.com/in/mugengana-kelly-dixon-018133317', icon: 'linkedin' as const },
];

export const navLinks = [
  { label: 'Home', href: '/home' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];
