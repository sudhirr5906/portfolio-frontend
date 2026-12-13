export const NAV_ITEMS = [
  { label: "Home", href: "/", id: "home" },
  { label: "About", href: "/about", id: "about" },
  { label: "Skills", href: "/skills", id: "skills" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "Experience", href: "/experience", id: "experience" },
  { label: "Services", href: "/services", id: "services" },
  { label: "Contact", href: "/contact", id: "contact" },
] as const;

export const PROJECT_CATEGORY_TABS = [
  { label: "All Projects", value: "all" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Next.js", value: "nextjs" },
  { label: "MERN", value: "mern" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "Other", value: "other" },
] as const;

export const SKILL_CATEGORY_TABS = [
  { label: "All", value: "all" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "Database", value: "database" },
  { label: "Tools", value: "tools" },
  { label: "Other", value: "other" },
] as const;

export const PROJECT_TYPES = [
  "Full Stack Web Application",
  "Next.js / React Frontend",
  "MERN Stack Platform",
  "REST API & Backend Architecture",
  "Admin Dashboard / CMS",
  "Performance Optimization",
  "General Inquiry",
] as const;

export const PROJECT_BUDGETS = [
  "Under $2,500",
  "$2,500 - $5,000",
  "$5,000 - $10,000",
  "$10,000+",
  "Let's Discuss",
] as const;
