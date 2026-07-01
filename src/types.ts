export interface Project {
  id: string;
  title: string;
  category: string;
  client: string;
  image: string;
  metrics: {
    label: string;
    value: string;
  }[];
  challenge: string;
  solution: string;
  result: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export interface AuditFinding {
  category: string;
  status: "poor" | "fair" | "good";
  detail: string;
}

export interface AuditRoadmapItem {
  step: number;
  title: string;
  impact: "High" | "Medium" | "Low";
  description: string;
}

export interface AuditResult {
  score: number;
  status: string;
  findings: AuditFinding[];
  roadmap: AuditRoadmapItem[];
  consultationOffer: string;
}

export interface AIOpportunity {
  tool: string;
  benefit: string;
  priority: "High" | "Medium" | "Low";
}

export interface AIReadinessResult {
  readinessScore: number;
  tier: "Aspirational" | "Foundational" | "Integration Ready" | "AI Native Leader";
  summary: string;
  strengths: string[];
  gaps: string[];
  opportunities: AIOpportunity[];
  nextSteps: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  slug: string;
}
