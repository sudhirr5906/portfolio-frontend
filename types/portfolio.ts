export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  limit: number;
}

export interface MediaRef {
  url: string;
  publicId?: string;
  alt?: string;
  caption?: string;
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
  youtube?: string;
  dribbble?: string;
}

export interface Profile {
  _id: string;
  fullName: string;
  headline: string;
  rotatingTitles: string[];
  shortBio: string;
  aboutTitle: string;
  aboutDescription: string;
  developmentApproach: string;
  technicalInterests: string[];
  careerObjectives: string;
  avatar?: MediaRef;
  resume?: {
    url: string;
    publicId?: string;
    fileName?: string;
  };
  email?: string;
  phone?: string;
  location?: string;
  availabilityStatus: "available" | "busy" | "unavailable";
  availabilityText: string;
  stats: {
    yearsOfExperience: number;
    projectsCompleted: number;
    technologiesCount: number;
    happyClients: number;
  };
  socialLinks?: SocialLinks;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
    ogImage?: string;
  };
}

export interface SiteSettings {
  _id: string;
  siteTitle: string;
  siteDescription: string;
  logo?: MediaRef;
  favicon?: { url: string; publicId?: string };
  defaultTheme: "dark" | "light" | "system";
  footerText: string;
  copyrightText: string;
  availabilityStatus: "available" | "busy" | "unavailable";
  contactEmail?: string;
  contactPhone?: string;
  location?: string;
  resumeUrl?: string;
  socialLinks?: SocialLinks;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string;
    twitterHandle?: string;
  };
}

export type ProjectCategory =
  | "frontend"
  | "backend"
  | "fullstack"
  | "mern"
  | "nextjs"
  | "other";

export interface Project {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  overview?: string;
  detailedDescription?: string;
  objectives?: string[];
  problemStatement?: string;
  solution?: string;
  features?: string[];
  challenges?: string[];
  solutionsImplemented?: string[];
  results?: string[];
  category: ProjectCategory;
  projectType?: string;
  technologies: string[];
  thumbnail?: MediaRef;
  gallery?: MediaRef[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  status: "draft" | "published";
  displayOrder: number;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  createdAt: string;
}

export type SkillCategory =
  | "frontend"
  | "backend"
  | "database"
  | "tools"
  | "other";

export interface Skill {
  _id: string;
  name: string;
  category: SkillCategory;
  icon?: string;
  proficiency?: number | null;
  showProficiency: boolean;
  displayOrder: number;
  isEnabled: boolean;
}

export interface Experience {
  _id: string;
  companyName: string;
  position: string;
  employmentType:
    | "full-time"
    | "part-time"
    | "contract"
    | "freelance"
    | "internship";
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  location?: string;
  companyUrl?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  icon?: string;
  description: string;
  benefits: string[];
  ctaText?: string;
}

export interface Testimonial {
  _id: string;
  clientName: string;
  clientDesignation?: string;
  companyName?: string;
  avatar?: MediaRef;
  review: string;
  rating: number;
}

export interface PortfolioPayload {
  profile: Profile | null;
  settings: SiteSettings | null;
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  services: Service[];
  testimonials: Testimonial[];
}

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  projectType: string;
  projectBudget?: string;
  message: string;
  website?: string;
}
