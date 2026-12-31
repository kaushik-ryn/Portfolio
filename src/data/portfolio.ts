// Edit public links here when real profile and project URLs are available.
export const socialLinks = [
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
  { label: "LeetCode", href: "https://leetcode.com/", icon: "code" },
  { label: "Email", href: "mailto:kaushikroy.20x@gmail.com", icon: "mail" },
] as const;

export const skills = [
  { title: "Languages", number: "01", items: ["C", "C++", "Python", "Java", "JavaScript"] },
  { title: "ML & AI", number: "02", items: ["Machine Learning", "Deep Learning", "Artificial Intelligence", "Model Evaluation"] },
  { title: "Data Science", number: "03", items: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn", "Data Analysis", "Data Visualization"] },
  { title: "Frontend", number: "04", items: ["HTML5", "React.js", "Figma"] },
  { title: "Backend", number: "05", items: ["Django", "Node.js", "Express"] },
  { title: "Tools & Databases", number: "06", items: ["Git & GitHub", "MongoDB", "Docker", "GitHub Actions", "AWS Cloud", "Cursor", "Claude Code", "OpenAI Codex"] },
  { title: "Core CS", number: "07", items: ["Data Structures", "OOP", "System Design"] },
];

export const experience = [
  { company: "Cre8mark", role: "Technical Lead & Developer", period: "June 2025 — July 2025", description: "Built a Django-based Restaurant Management System handling real-time orders and user data. Improved efficiency by 20–30% through authentication and database optimization, while enabling seamless communication via RESTful APIs.", tags: ["Django", "REST APIs", "Database Optimization"] },
];

export type ProjectCategory = "AI / ML" | "Full-Stack" | "UI / Brand";
export type ProjectArtKind = "cheque" | "restaurant" | "commerce" | "ombak";
export interface Project {
  number: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  tags: string[];
  github: string;
  demo: string;
  demoLabel?: string;
  brandIdentityPdf?: string;
  art: ProjectArtKind;
}
export const projects: Project[] = [
  { number: "01", name: "eSignify", subtitle: "Cheque Verification System", category: "AI / ML", description: "AI-powered cheque verification using OCR, deep learning, and image preprocessing to extract and validate handwritten information—making verification more accurate and efficient.", tags: ["Python", "OCR", "Deep Learning"], github: "https://github.com/kaushik-ryn/eSignify", demo: "", art: "cheque" },
  { number: "02", name: "SnapMyEat", subtitle: "Restaurant Management System", category: "Full-Stack", description: "A Django and MySQL web application with an admin dashboard for orders, users, and inventory, plus secure authentication and role-based access control.", tags: ["Django", "MySQL", "Authentication"], github: "https://github.com/kaushik-ryn/SnapMyEat-Development", demo: "", art: "restaurant" },
  { number: "03", name: "Farm place", subtitle: "E-commerce Platform", category: "Full-Stack", description: "A scalable storefront built with React.js and Django, featuring product listings, authentication, a shopping cart, and optimized RESTful APIs.", tags: ["React.js", "Django", "REST APIs"], github: "https://github.com/kaushik-ryn/Farmplace", demo: "https://farmplace-lcm5.onrender.com/", art: "commerce" },
  { number: "04", name: "Ombak Coffee", subtitle: "Brand Identity & Coastal Café UI", category: "UI / Brand", description: "A coastal specialty coffee brand identity and responsive web UI featuring custom mascots, packaging, typography (Gelasio), color system, merch, and an interactive storefront.", tags: ["Brand Identity", "UI Design", "HTML / CSS"], github: "https://github.com/kaushik-ryn/Ombak-Coffee---UI-", demo: "https://kaushik-ryn.github.io/Ombak-Coffee---UI-/index.html", demoLabel: "Live Website", brandIdentityPdf: "/ombak-coffee-brand-identity.pdf", art: "ombak" },
];

export const achievements = [
  { value: "400+", title: "LeetCode problems", detail: "2000+ contest rating" },
  { value: "VP", title: "DSW Club", detail: "Leading teams and initiatives" },
  { value: "02", title: "Hackathon runner-up", detail: "Galgotias International Hackathon" },
  { value: "++", title: "Coding competitions", detail: "Multiple college-level wins" },
];

export const education = [
  { degree: "B.Tech in Artificial Intelligence", school: "Noida Institute of Engineering and Technology", year: "2023 — 2027" },
  { degree: "Senior Secondary (XII)", school: "Mukularanyam English School", year: "2023" },
  { degree: "High School (X)", school: "Mukularanyam English School", year: "2021" },
];
