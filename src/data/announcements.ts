export interface ClubAnnouncement {
  id: string;
  title: string;
  category: 'General' | 'Recruitment' | 'Infrastructure' | 'Workshop' | 'Deadline';
  date: string;
  author: string;
  authorRole: string;
  important: boolean;
  content: string;
  tags: string[];
}

export const ANNOUNCEMENTS_DATA: ClubAnnouncement[] = [
  {
    id: 'ann-01',
    title: 'Pulsar GPU Cluster Expansion: 4x RTX 4090 Nodes Online',
    category: 'Infrastructure',
    date: 'Nov 24, 2026',
    author: 'Aarav Sharma',
    authorRole: 'Club President',
    important: true,
    content: 'Thanks to grant funding from the engineering department, our student-managed Pulsar compute cluster now features an additional 4x RTX 4090 node dedicated to member fine-tuning and diffusion research. SSH credentials and queue submission guidelines have been updated in the member docs.',
    tags: ['GPU', 'Cluster', 'Machine Learning', 'Infrastructure'],
  },
  {
    id: 'ann-02',
    title: 'Call for Lightning Talks: Annual Technovation Expo 2027',
    category: 'Deadline',
    date: 'Nov 20, 2026',
    author: 'Riya Gupta',
    authorRole: 'Head of Operations',
    important: false,
    content: 'Submissions are officially open for 10-minute student lightning talks at the upcoming Annual Technovation Expo. Whether you have built an eccentric CLI tool, benchmarked a new consensus protocol, or synthesized generative visuals, submit your abstract by Dec 15.',
    tags: ['Expo', 'Lightning Talks', 'Community'],
  },
  {
    id: 'ann-03',
    title: 'Hardware Bay Safety Briefing & SMD Soldering Station Slots',
    category: 'Workshop',
    date: 'Nov 16, 2026',
    author: 'Kabir Sen',
    authorRole: 'Hardware Lead',
    important: true,
    content: 'To use the new hot-air reflow stations, oscilloscopes, and Formlabs 3D printers in Hall 4, all active members must complete the mandatory 30-minute safety briefing scheduled for this Friday at 17:00 IST.',
    tags: ['Hardware', 'Safety', 'Robotics'],
  },
  {
    id: 'ann-04',
    title: 'Spring 2027 Core Team Mentorship Circles',
    category: 'General',
    date: 'Nov 10, 2026',
    author: 'Ananya Patel',
    authorRole: 'AI Research Lead',
    important: false,
    content: 'We are pairing second and third-year members with senior leads for bi-weekly paper reading and architecture teardowns. Topics this cycle cover Diffusion Transformers, eBPF Linux observability, and WebGPU compute shaders.',
    tags: ['Mentorship', 'Learning', 'Research'],
  },
];
