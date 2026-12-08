export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: 'WEB DEVELOPMENT' | 'AI / MACHINE LEARNING' | 'ROBOTICS' | 'DESIGN' | 'OTHER';
  year: string;
  featured: boolean;
  problem: string;
  solution: string;
  description: string;
  technologies: string[];
  contributors: {
    name: string;
    role: string;
  }[];
  githubUrl?: string;
  liveUrl?: string;
  coverImage: string;
  galleryImages: string[];
}

export const PROJECTS_DATA: Project[] = [
  {
    id: 'chronos-vcs',
    number: '01',
    title: 'CHRONOS CANVAS VCS',
    tagline: 'Decentralized spatial version control for collaborative generative design',
    category: 'WEB DEVELOPMENT',
    year: '2026',
    featured: true,
    problem: 'Traditional git-based version control models are ill-suited for spatial canvas editors, generative node graphs, and fluid non-linear design iterations.',
    solution: 'Chronos uses directed acyclic graph (DAG) snapshots with WebAssembly state compression, allowing designers to branch, merge, and scrub visual history in real time.',
    description: 'An open-source experimental studio canvas built for teams working with complex generative AI workflows. Features interactive timeline playback, visual branch difference comparisons, and instant webGL rendering.',
    technologies: ['React', 'TypeScript', 'WebAssembly', 'WebGL', 'Rust', 'CRDTs', 'Tailwind CSS'],
    contributors: [
      { name: 'Rohan Deshmukh', role: 'Full Stack & WebGL Engine' },
      { name: 'Meera Nair', role: 'UX Architecture & Interaction Design' },
      { name: 'Tanya Kapoor', role: 'Wasm Optimization & Storage' },
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com/chronos',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'sentinel-slam',
    number: '02',
    title: 'SENTINEL ROVER SLAM',
    tagline: 'Autonomous indoor navigation robot with stereo vision & real-time point clouds',
    category: 'ROBOTICS',
    year: '2026',
    featured: true,
    problem: 'GPS-denied environments like collapsed structures and complex multi-level warehouses require sub-centimeter autonomous mapping without external beacons.',
    solution: 'Custom differential-drive rover fusing 2D LiDAR, stereo infrared depth cameras, and onboard IMU extended Kalman filters using ROS2 running on NVIDIA Jetson Orin Nano.',
    description: 'Developed in the Technovation Hardware Bay, Sentinel navigates subterranean corridors, generating high-resolution 3D occupancy maps while identifying obstacles and dynamic hazards in real time.',
    technologies: ['ROS2', 'C++', 'Python', 'OpenCV', 'Jetson Orin', 'LiDAR', 'FreeRTOS'],
    contributors: [
      { name: 'Kabir Sen', role: 'Hardware & Kinematics Lead' },
      { name: 'Vikram Aditya', role: 'Sensor Fusion & Embedded Firmware' },
    ],
    githubUrl: 'https://github.com',
    coverImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'synapse-mesh',
    number: '03',
    title: 'SYNAPSE EDGE SPEECH',
    tagline: 'Ultra-low-latency on-device speech translation for accessible campus learning',
    category: 'AI / MACHINE LEARNING',
    year: '2026',
    featured: false,
    problem: 'Cloud-based translation services suffer from noticeable latency, network drops in large lecture halls, and privacy concerns for sensitive student accommodations.',
    solution: 'A 4-bit quantized bilingual transformer architecture executing entirely locally via WebGPU/CoreML with sub-180ms audio-to-text-to-translated-speech latency.',
    description: 'Empowers international and hearing-impaired students with real-time multilingual transcription and synthesis during fast-paced university seminars.',
    technologies: ['PyTorch', 'ONNX', 'WebGPU', 'Hugging Face', 'TypeScript', 'Audio DSP'],
    contributors: [
      { name: 'Ananya Patel', role: 'Quantization & Model Architecture' },
      { name: 'Siddharth Verma', role: 'Acoustic Feature Extraction' },
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com/synapse',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'kinetic-foundry',
    number: '04',
    title: 'KINETIC FOUNDRY',
    tagline: 'Algorithmic variable font laboratory exploring mechanical typography',
    category: 'DESIGN',
    year: '2026',
    featured: false,
    problem: 'Modern digital typography often feels static and detached from physics, lacking responsiveness to user voice, ambient sound, and mouse speed.',
    solution: 'A custom WebGL parametric typeface engine that modulates bezier contour tension and optical weights based on audio frequencies and scroll kinetics.',
    description: 'An interactive playground where typography behaves like physical liquid crystal or elastic metal rods, creating organic sculptural letterforms for editorial posters.',
    technologies: ['Three.js', 'GLSL', 'Canvas2D', 'OpenType.js', 'GSAP'],
    contributors: [
      { name: 'Meera Nair', role: 'Visual Concept & Geometry' },
      { name: 'Rohan Deshmukh', role: 'Shader Optimization' },
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com/foundry',
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'pulsar-cluster',
    number: '05',
    title: 'PULSAR CAMPUS CLUSTER',
    tagline: 'Sustainable high-availability compute cluster built from repurposed lab silicon',
    category: 'OTHER',
    year: '2025',
    featured: false,
    problem: 'High costs and long queues for university GPU resources limit student opportunities to experiment with distributed training and microservices.',
    solution: 'Designed and assembled a 32-node custom ARM blade rack utilizing decommissioned hardware, liquid-cooled radiators, and a lightweight Kubernetes orchestration layer.',
    description: 'Now provides round-the-clock free compute for all club members, running CI/CD runners, model fine-tuning experiments, and hosted staging environments.',
    technologies: ['Kubernetes', 'Linux', 'Ansible', 'Prometheus', 'Grafana', 'Hardware Custom Enclosure'],
    contributors: [
      { name: 'Aarav Sharma', role: 'Network Architecture & Cluster Setup' },
      { name: 'Tanya Kapoor', role: 'Observability & Automated Deployment' },
    ],
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'aura-audio',
    number: '06',
    title: 'AURA 3D SYNTHESIZER',
    tagline: 'Spatial audio synthesizer and reactive generative visualizer',
    category: 'WEB DEVELOPMENT',
    year: '2026',
    featured: false,
    problem: 'Browser audio engines are rarely integrated with spatial 3D physics engines to enable intuitive gestural music creation.',
    solution: 'Built an interactive Web Audio API FM synthesis workstation where virtual 3D nodes generate harmonic frequencies according to their spatial distance and collision velocity.',
    description: 'Visitors position resonant spheres in an interactive Three.js chamber, generating mesmerizing binaural soundscapes and real-time mesh distortions.',
    technologies: ['Web Audio API', 'React Three Fiber', 'Three.js', 'GLSL', 'TypeScript'],
    contributors: [
      { name: 'Rohan Deshmukh', role: 'Audio Synthesis Engine' },
      { name: 'Aarav Sharma', role: 'Physics Integration' },
    ],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com/aura',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    ],
  },
];
