// Mock data for Humoyun Mirzo Portfolio

export const personalInfo = {
  name: "Humoyun Mirzo",
  profession: "Full-stack Developer",
  title: "Creative Full-stack Developer",
  description: "Men zamonaviy veb-texnologiyalar yordamida mukammal digital yechimlar yarataman. Frontend va backend rivojlantirishda keng tajribaga egaman.",
  profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  location: "Toshkent, O'zbekiston",
  email: "humoyun.mirzo@gmail.com",
  phone: "+998 90 123 45 67"
};

export const aboutInfo = {
  bio: "Men 3+ yillik tajribaga ega Full-stack Developerrman. Zamonaviy veb-texnologiyalar va dizayn tamoyillari bilan ishlashni yaxshi ko'raman. Har bir loyihada sifat va foydalanuvchi tajribasiga alohida e'tibor beraman.",
  experience: "3+ Years",
  projects: "50+ Projects",
  clients: "25+ Clients",
  education: [
    {
      degree: "Dasturlash kurslari",
      institution: "IT Academy",
      year: "2021-2022"
    },
    {
      degree: "Kompyuter Injiniringi",  
      institution: "TATU",
      year: "2020-2024"
    }
  ]
};

export const skills = [
  {
    name: "JavaScript",
    level: 90,
    category: "Frontend",
    icon: "code"
  },
  {
    name: "React",
    level: 85,
    category: "Frontend", 
    icon: "components"
  },
  {
    name: "Photoshop",
    level: 75,
    category: "Design",
    icon: "image"
  },
  {
    name: "Node.js",
    level: 80,
    category: "Backend",
    icon: "server"
  },
  {
    name: "MongoDB",
    level: 75,
    category: "Database",
    icon: "database"
  },
  {
    name: "Git",
    level: 85,
    category: "Tools",
    icon: "git-branch"
  }
];

export const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Zamonaviy onlayn do'kon platformasi React va Node.js yordamida yaratilgan",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Jamoa uchun vazifalarni boshqarish ilovasi real-time yangilanishlar bilan",
    technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
    category: "Web App",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 3,
    title: "Brand Design System",
    description: "Kompaniya uchun to'liq brand identifikatsiya va dizayn tizimi",
    technologies: ["Photoshop", "Figma", "Illustrator"],
    category: "Design",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=500&h=300&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  }
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/humoyunmirzo",
    icon: "github"
  },
  {
    name: "LinkedIn", 
    url: "https://linkedin.com/in/humoyunmirzo",
    icon: "linkedin"
  },
  {
    name: "Telegram",
    url: "https://t.me/humoyunmirzo",
    icon: "send"
  },
  {
    name: "Instagram",
    url: "https://instagram.com/humoyunmirzo",
    icon: "instagram"
  }
];

export const projectCategories = [
  "All",
  "Web Development", 
  "Web App",
  "Design",
  "Mobile"
];