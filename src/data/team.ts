export interface TeamMember {
  id: string;
  name: string;
  role: string;
  team: 'Core Leadership' | 'Software Engineering' | 'Machine Learning' | 'Hardware & Robotics' | 'Design & Creative';
  bio: string;
  skills: string[];
  photo: string;
  year: string;
  branch: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  email: string;
  // Spatial coordinates for the interactive graph (normalized 0-100 or -100 to 100)
  graphPosition: {
    x: number;
    y: number;
    size: number;
  };
  connectedTo: string[]; // ids of connected team members
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'aarav-sharma',
    name: 'Aarav Sharma',
    role: 'Club President & Lead Architect',
    team: 'Core Leadership',
    bio: 'Systems thinker fascinated by distributed computing and community engineering. Passionate about bringing multidisciplinary student talent together to ship meaningful technology.',
    skills: ['Distributed Systems', 'Go', 'Rust', 'Kubernetes', 'Product Architecture'],
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    year: 'Final Year',
    branch: 'Computer Science & Engineering',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'aarav@technovation.club',
    graphPosition: { x: 0, y: 0, size: 28 },
    connectedTo: ['ananya-patel', 'rohan-deshmukh', 'meera-nair', 'kabir-sen', 'riya-gupta'],
  },
  {
    id: 'ananya-patel',
    name: 'Ananya Patel',
    role: 'Vice President & AI Research Lead',
    team: 'Machine Learning',
    bio: 'Researches multimodal representations and parameter-efficient model adaptations. Loves mentoring first-year students in deep learning and PyTorch fundamentals.',
    skills: ['PyTorch', 'Transformers', 'Diffusion Models', 'Python', 'MLOps'],
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    year: 'Final Year',
    branch: 'Data Science & Artificial Intelligence',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'ananya@technovation.club',
    graphPosition: { x: -35, y: -25, size: 22 },
    connectedTo: ['aarav-sharma', 'siddharth-verma'],
  },
  {
    id: 'rohan-deshmukh',
    name: 'Rohan Deshmukh',
    role: 'Technical Lead // Web & Cloud',
    team: 'Software Engineering',
    bio: 'Full-stack craftsman obsessed with web performance, WebGL graphics, and type-safe systems. Maintains several open-source utility libraries.',
    skills: ['TypeScript', 'React', 'Three.js', 'Next.js', 'Node.js', 'PostgreSQL'],
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    year: 'Third Year',
    branch: 'Information Technology',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'rohan@technovation.club',
    graphPosition: { x: 38, y: -22, size: 22 },
    connectedTo: ['aarav-sharma', 'tanya-kapoor'],
  },
  {
    id: 'meera-nair',
    name: 'Meera Nair',
    role: 'Creative Director & Spatial UI Lead',
    team: 'Design & Creative',
    bio: 'Explores the intersection of typography, generative graphics, and human-computer interactions. Believes every technological artifact deserves artistic intention.',
    skills: ['Creative Direction', 'Figma', 'WebGL Shaders', 'Design Systems', '3D Modeling'],
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    year: 'Third Year',
    branch: 'Design & Human-Centered Computing',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'meera@technovation.club',
    graphPosition: { x: 42, y: 30, size: 22 },
    connectedTo: ['aarav-sharma', 'rohan-deshmukh'],
  },
  {
    id: 'kabir-sen',
    name: 'Kabir Sen',
    role: 'Hardware & Autonomous Systems Lead',
    team: 'Hardware & Robotics',
    bio: 'Robotics enthusiast building autonomous navigation rovers and edge computing hardware. Frequently found in the lab surrounded by microcontrollers and soldering smoke.',
    skills: ['ROS2', 'Embedded C++', 'PCB Design', 'Computer Vision', 'LiDAR SLAM'],
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    year: 'Final Year',
    branch: 'Mechanical & Automation Engineering',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'kabir@technovation.club',
    graphPosition: { x: -40, y: 32, size: 22 },
    connectedTo: ['aarav-sharma', 'vikram-aditya'],
  },
  {
    id: 'riya-gupta',
    name: 'Riya Gupta',
    role: 'Head of Operations & Partnerships',
    team: 'Core Leadership',
    bio: 'Connects the club with industry mentors, sponsors, and research institutes. Coordinates hackathons, logistics, and student community outreach.',
    skills: ['Event Production', 'Partnerships', 'Community Growth', 'Public Speaking'],
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    year: 'Third Year',
    branch: 'Computer Science & Engineering',
    linkedin: 'https://linkedin.com',
    email: 'riya@technovation.club',
    graphPosition: { x: 0, y: 48, size: 20 },
    connectedTo: ['aarav-sharma'],
  },
  {
    id: 'siddharth-verma',
    name: 'Siddharth Verma',
    role: 'ML Research Fellow',
    team: 'Machine Learning',
    bio: 'Exploring neural audio synthesis, Whisper fine-tuning, and low-latency speech agents for accessible computing.',
    skills: ['PyTorch', 'Audio DSP', 'Hugging Face', 'FastAPI'],
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
    year: 'Second Year',
    branch: 'Computer Science & Engineering',
    github: 'https://github.com',
    email: 'siddharth@technovation.club',
    graphPosition: { x: -62, y: -45, size: 16 },
    connectedTo: ['ananya-patel'],
  },
  {
    id: 'tanya-kapoor',
    name: 'Tanya Kapoor',
    role: 'Systems & DevOps Engineer',
    team: 'Software Engineering',
    bio: 'Passionate about automated CI/CD pipelines, container orchestration, and zero-downtime student cluster infrastructures.',
    skills: ['Docker', 'Terraform', 'Linux Internals', 'GitHub Actions', 'Go'],
    photo: 'https://images.unsplash.com/photo-1534751516642-a171ed292a87?auto=format&fit=crop&w=600&q=80',
    year: 'Second Year',
    branch: 'Information Technology',
    github: 'https://github.com',
    email: 'tanya@technovation.club',
    graphPosition: { x: 65, y: -40, size: 16 },
    connectedTo: ['rohan-deshmukh'],
  },
  {
    id: 'vikram-aditya',
    name: 'Vikram Aditya',
    role: 'Embedded Systems Developer',
    team: 'Hardware & Robotics',
    bio: 'Designing flight controllers for campus drone projects and implementing low-power mesh sensor networks.',
    skills: ['ESP32', 'FreeRTOS', 'KiCad', 'CAN Bus', 'BLE'],
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    year: 'Third Year',
    branch: 'Electronics & Communication',
    github: 'https://github.com',
    email: 'vikram@technovation.club',
    graphPosition: { x: -66, y: 55, size: 16 },
    connectedTo: ['kabir-sen'],
  },
];
