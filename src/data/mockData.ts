import { Job, Company } from '../types';

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    recruiterId: 'mock-recruiter-1',
    title: 'Senior AI Engineer',
    company: 'NeuralSync',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$180k - $250k',
    logo: 'https://picsum.photos/seed/neural/100/100',
    postedAt: '2 days ago',
    description: 'Lead the development of our next-gen LLM orchestration platform.',
    tags: ['Python', 'PyTorch', 'LLMs'],
    aiMatchScore: 98
  },
  {
    id: '2',
    recruiterId: 'mock-recruiter-1',
    title: 'Product Designer',
    company: 'VividFlow',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120k - $160k',
    logo: 'https://picsum.photos/seed/vivid/100/100',
    postedAt: '5 hours ago',
    description: 'Design intuitive interfaces for our creative automation tools.',
    tags: ['Figma', 'UI/UX', 'Motion'],
    aiMatchScore: 85
  },
  {
    id: '3',
    recruiterId: 'mock-recruiter-2',
    title: 'Backend Developer',
    company: 'CloudScale',
    location: 'Austin, TX',
    type: 'Contract',
    salary: '$90 - $120 / hr',
    logo: 'https://picsum.photos/seed/cloud/100/100',
    postedAt: '1 day ago',
    description: 'Optimize high-throughput microservices for global scale.',
    tags: ['Go', 'Kubernetes', 'gRPC'],
    aiMatchScore: 72
  },
  {
    id: '4',
    recruiterId: 'mock-recruiter-2',
    title: 'Growth Marketer',
    company: 'SkyRocket',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$100k - $140k',
    logo: 'https://picsum.photos/seed/rocket/100/100',
    postedAt: '3 days ago',
    description: 'Drive user acquisition through data-driven AI strategies.',
    tags: ['SEO', 'Analytics', 'AI Tools'],
    aiMatchScore: 91
  }
];

export const MOCK_COMPANIES: Company[] = [
  {
    id: 'c1',
    name: 'NeuralSync',
    logo: 'https://picsum.photos/seed/neural/200/200',
    industry: 'Artificial Intelligence',
    size: '50-200 employees',
    description: 'NeuralSync is pioneering the future of human-AI collaboration.',
    openRoles: 12,
    milestones: [
      { year: '2022', title: 'Founded', description: 'NeuralSync was born in a small garage in Palo Alto.' },
      { year: '2023', title: 'Series A', description: 'Raised $25M to scale our core AI engine.' },
      { year: '2024', title: 'Global Launch', description: 'Reached 1M active users worldwide.' }
    ]
  },
  {
    id: 'c2',
    name: 'VividFlow',
    logo: 'https://picsum.photos/seed/vivid/200/200',
    industry: 'Design Tech',
    size: '10-50 employees',
    description: 'Empowering creators with AI-assisted design workflows.',
    openRoles: 5,
    milestones: [
      { year: '2023', title: 'Beta Launch', description: 'First 10,000 designers joined the platform.' },
      { year: '2024', title: 'Adobe Integration', description: 'Partnered with Adobe for seamless workflows.' }
    ]
  }
];
