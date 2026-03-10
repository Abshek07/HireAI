export type UserRole = 'seeker' | 'recruiter';

export interface Job {
  id: string;
  recruiterId: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: string;
  logo?: string;
  postedAt: any; // Can be string or timestamp
  description: string;
  tags: string[];
  aiMatchScore?: number;
  applicantsCount?: number;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  description: string;
  milestones: Milestone[];
  openRoles: number;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface Application {
  id: string;
  jobId: string;
  seekerId: string;
  recruiterId: string;
  status: 'pending' | 'reviewed' | 'interviewing' | 'accepted' | 'rejected';
  appliedAt: any;
  jobTitle: string;
  companyName: string;
}
