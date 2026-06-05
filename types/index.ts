export interface Benefit {
  icon: string;
  title: string;
  description: string;
}

export interface CompanyInfo {
  industry: string;
  size: string;
  founded: string;
  description: string;
}

export interface SimilarJob {
  id: string;
  title: string;
  company: string;
  location: string;
}

export type JobType = "Full-time" | "Contract" | "Part-time";
export type ExperienceLevel = "Entry" | "Mid" | "Senior";
export type WorkModel = "Remote" | "Hybrid" | "On-site";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: JobType;
  level: ExperienceLevel;
  workModel: WorkModel;
  postedDaysAgo: number;
  tags: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: Benefit[];
  companyInfo: CompanyInfo;
  similarJobs: SimilarJob[];
  views: number;
  postedDate: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface Application {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  status: "UNDER_REVIEW" | "INTERVIEW_SET" | "REJECTED" | "OFFER";
  appliedDaysAgo: number;
  companyInitial: string;
}

export interface FilterState {
  jobTypes: JobType[];
  salaryRange: string;
  levels: ExperienceLevel[];
  workModels: WorkModel[];
}
