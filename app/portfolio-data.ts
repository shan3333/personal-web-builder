// Keep personal destinations centralized so temporary URLs are easy to replace.
export const contact = {
  email: "sliu10133@gmail.com",
  linkedin: "https://www.linkedin.com/in/shan-liu-6b5800195/",
  github: "https://github.com/shan3333",
  cv: "/shan-liu-cv.pdf",
  profilePhoto: "/images/shan-profile.jpg",
};

export const projects = [
  { title: "The Hague Appointment Alert", description: "Live service monitoring selected The Hague municipality appointments and sending Telegram alerts when availability matches a customer's preferred dates.", technologies: ["TypeScript", "Node.js", "Playwright", "Telegram", "Google Cloud", "Codex"], highlights: ["Monitors multiple supported appointment types against customer-specific date ranges", "Sends Telegram alerts with booking links; customers book directly with the municipality", "Runs automated monitoring with simulation coverage, tests, and CI"], githubUrl: "", liveUrl: "https://appointments.authenticbecome.com/", status: "Live", featured: true, mark: "DH", timeline: "AUG 2026 – PRESENT", theme: "hague" },
  { title: "Authentic Career Network (ACN)", description: "Independently built international mentorship platform connecting students and professionals with experienced mentors for overseas job searches, career transitions, networking, and professional development.", technologies: ["Next.js", "React", "TypeScript", "Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "Stripe"], highlights: ["Mentor discovery, professional profiles, and free or paid one-to-one sessions", "Mentor-set pricing, session length, and availability with request, communication, and booking workflows", "Full-stack product architecture with Stripe Checkout and Stripe Connect payments"], githubUrl: "", liveUrl: "https://authenticcareernetwork.com/mentors/", status: "Live", featured: true, mark: "ACN", timeline: "SEP 2026 – PRESENT", theme: "acn" },
];

export const impact = [
  { label: "Performance", metric: "416 → 2", clarification: "Queries per request", story: "Resolved an N+1 ORM issue, reducing endpoint latency from 213ms to 13ms." },
  { label: "Architecture", metric: "97%", clarification: "Performance improvement", story: "Compared multiple architectural approaches and built proof-of-concept evidence. The selected materialized-view solution improved performance by 97%." },
  { label: "Testing", metric: "5,000+", clarification: "API tests", story: "Co-developed an API testing framework that was adopted team-wide, improving backend test quality and coverage." },
  { label: "Security", metric: "121 → 0", clarification: "Vulnerabilities", story: "Introduced daily vulnerability scanning across 10+ services and coordinated remediation until known vulnerabilities were reduced to zero." },
  { label: "Automation", metric: "Hours → Min", clarification: "SDK generation time", story: "Automated SDK generation workflows, reducing generation time from hours to minutes while preserving repeatability and quality checks." },
];

export const experience = [
  { company: "Evident", title: "Software Engineer", location: "UK", dates: "May 2021 — May 2025", summary: "Built and improved scalable backend systems, REST APIs, infrastructure, and engineering workflows in a cross-functional product environment.", outcomes: ["Automated Annual Audit operations, reducing workload by approximately 80%, and helped make onboarding approximately 60% faster", "Improved APIs, performance, testing, security, and release infrastructure—helping move releases from days to hours", "Resolved 50+ high-priority issues through root-cause analysis and led onboarding sessions for 10+ colleagues"] },
  { company: "xeArts", title: "Web Developer", location: "Japan", dates: "Apr 2018 — May 2021", summary: "Developed full-stack web applications and integrations across e-commerce, frontend, backend optimization, and automation.", outcomes: ["Built PHP and PostgreSQL applications with Shopify, Google Translate, and Instagram integrations", "Explored machine learning in production-adjacent work, using a CNN image-classification model to help categorize product images"] },
];

export const skills = [
  { title: "Backend Engineering", items: ["PHP", "Symfony", "API Platform", "Laravel", "Python", "Java", "REST", "OpenAPI"] },
  { title: "Data & Performance", items: ["PostgreSQL", "MySQL", "Redis", "query optimization", "ORM optimization", "caching"] },
  { title: "Infrastructure", items: ["Docker", "Kubernetes", "AWS", "Google Cloud", "CI/CD", "GitHub Actions", "Linux"] },
  { title: "Testing & Reliability", items: ["PHPUnit", "API testing", "integration testing", "monitoring", "debugging"] },
  { title: "Frontend", items: ["TypeScript", "JavaScript", "Vue.js", "HTML", "CSS"] },
  { title: "AI-assisted Development", items: ["OpenAI Codex", "TensorFlow", "PyTorch", "scikit-learn", "NumPy"] },
];
