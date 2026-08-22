
// ---------- USER ----------
export const user = {
  name: "Rudra Verma",
  role: "Full Stack Developer",
  tagline: "I build things for the web.",
  bio: "A short 2-3 line bio about who you are, what you do, and what you're passionate about.",
  email: "you@example.com",
  phone: "+91 00000 00000",
  location: "Kolkata, India",
  avatar: "/assets/avatar.png",       // path to your profile image
  resumeUrl: "/assets/resume.pdf",    // path to downloadable resume
};

// ---------- SOCIAL LINKS ----------
export const socialLinks = [
  { name: "GitHub", url: "https://github.com/yourusername", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/yourusername", icon: "linkedin" },
  { name: "Twitter", url: "https://twitter.com/yourusername", icon: "twitter" },
  { name: "Instagram", url: "https://instagram.com/yourusername", icon: "instagram" },
];

// ---------- SKILLS ----------
export const skills = {
  frontend: [
    { name: "React", icon: "react" },
    { name: "Tailwind CSS", icon: "tailwindcss" },
  ],
  backend: [
    { name: "Node.js", icon: "nodejs" },
    { name: "Express", icon: "express" },
  ],
  languages: [
    { name: "JavaScript", icon: "javascript" },
    { name: "Python", icon: "python" },
  ],
  others: [
    { name: "MongoDB", icon: "mongodb" },
    { name: "Git", icon: "git" },
  ],
};

// ---------- PROJECTS ----------
export const projects = [
  {
    id: 1,
    title: "Project Name",
    description: "A short description of what this project does and the problem it solves.",
    image: "/assets/projects/project1.png",
    tags: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/yourusername/project1",
    liveUrl: "https://project1-demo.com",
    featured: true,
  },
  {
    id: 2,
    title: "Another Project",
    description: "Description of the second project.",
    image: "/assets/projects/project2.png",
    tags: ["Next.js", "Tailwind CSS"],
    githubUrl: "https://github.com/yourusername/project2",
    liveUrl: "",
    featured: false,
  },
];

// ---------- CERTIFICATES ----------
export const certificates = [
  {
    id: 1,
    title: "Certificate Name",
    issuer: "Issuing Organization",
    date: "2024-06",
    credentialUrl: "https://verify-link.com/credential-id",
    image: "/assets/certificates/cert1.png",
  },
  {
    id: 2,
    title: "Another Certificate",
    issuer: "Issuing Organization",
    date: "2023-11",
    credentialUrl: "",
    image: "/assets/certificates/cert2.png",
  },
];

// ---------- EXPERIENCE ----------
export const experience = [
  {
    id: 1,
    role: "Software Engineer",
    company: "Company Name",
    duration: "Jan 2024 - Present",
    location: "Remote",
    description: "What you did / worked on in this role.",
  },
];

// ---------- EDUCATION ----------
export const education = [
  {
    id: 1,
    degree: "B.Tech in Computer Science",
    institution: "Your College Name",
    duration: "2021 - 2025",
    score: "8.5 CGPA",
  },
];
