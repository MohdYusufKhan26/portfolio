export const profile = {
  name: "Mohd Yusuf Khan",
  title: "Database Engineer | SQL Developer",
  /* location: "Noida, Uttar Pradesh, India", */
  email: "yusufkhan.engg@gmail.com",
  phone: "", // Optional: add your phone number here, e.g. "+91 XXXXX XXXXX". Hidden while empty.
  linkedin: "https://www.linkedin.com/in/mohd-yusuf-khan-673b59225/",
  resume: "/resume.pdf",
  typed: ["Database  Engineer", "SQL Developer", "MySQL & SQL Server Specialist"],
  intro:
    "I design, optimize, and support MySQL and Microsoft SQL Server databases for high-volume, QR-code-based transaction systems.",
  summary: [
    "I am a Database Support Engineer with 2 years of experience designing, optimizing, and supporting MySQL and Microsoft SQL Server databases for high-volume, QR-code-based transaction systems.",
    "My expertise includes complex SQL queries, joins, CTEs, stored procedures, UDFs, indexing, query optimization, database administration, data migration, and backup and recovery.",
    "I enjoy building reliable, scalable, and secure database systems that solve real-world business problems.",
  ],
  highlights: [
    "2 years in database engineering",
    "Enterprise work for Indian Oil and Balmer Lawrie",
    "MySQL and Microsoft SQL Server",
    "B.Tech, AKTU (2024)",
  ],
};

export const skills = [
  { group: "Databases", icon: "Database", items: ["MySQL", "Microsoft SQL Server", "Maria DB"] },
  { group: "Programming", icon: "Terminal", items: ["SQL", "Python"] },
  {
    group: "SQL Development",
    icon: "Braces",
    items: ["Complex Joins", "CTEs", "Stored Procedures", "Views", "UDFs", "Temporary Tables"],
  },
  {
    group: "Administration & Performance",
    icon: "Gauge",
    items: ["Indexing", "Query Optimization", "Performance Tuning", "Backup & Recovery", "Data Migration", "Data Integrity"],
  },
  {
    group: "Tools",
    icon: "Wrench",
    items: ["SQLyog", "MySQL Workbench", "Microsoft Excel", "Power BI", "Microsoft Word"],
  },
];

export const experience = [
  {
    company: "GTI Infotel Pvt. Ltd.",
    role: "Database Support Engineer",
    period: "January 2026 – Present",
    points: [
      "Write and optimize SQL queries to retrieve, transform, and analyze large datasets.",
      "Improve query performance through indexing and query tuning.",
      "Troubleshoot database bottlenecks and data inconsistencies.",
      "Support migration of legacy data between database platforms.",
      "Maintain database backups and recovery plans.",
      "Coordinate with developers and system administrators to ensure database integrity, availability, and security.",
    ],
    tech: ["MySQL", "SQLyog", "Excel", "Python", "API Testing"],
  },
  {
    company: "Code Eternity Pvt. Ltd.",
    role: "Associate Software Developer",
    period: "August 2024 – October 2025",
    points: [
      "Built and maintained database logic for Hospital Information Management System (HIMS) project",
      "Developed stored procedures for patient registration, billing, and reports",
      "Implemented billing logic for OPD/IPD/Lab modules",
      "Generated daily & monthly revenue reports",
      "Supported API testing by validating backend database data",
    ],
    tech: ["SQL Server", "MySQL", "Excel", "Python"],
  },
];

export const projects = [
  {
    name: "CCTS – LPG Cylinder Track & Trace",
    client: "Indian Oil Corporation Limited (IOCL)",
    icon: "Container",
    description:
      "A cloud-based LPG cylinder tracking system that monitors cylinders throughout their lifecycle, from bottling plants to distributors and customers, including return cycles.",
    points: [
      "Managed SQL databases for the cylinder tracking platform.",
      "Developed database logic for QR-code scanning and cylinder history.",
      "Implemented delivery tracking and cylinder return-cycle logic.",
      "Created optimized SQL queries, reports, and dashboard datasets.",
      "Integrated database systems with SAP/SDMS APIs and mobile scanning applications.",
      "Supported real-time data synchronization.",
    ],
    tech: ["MySQL", "SQL", "Laravel/PHP integration", "REST APIs"],
  },
  {
    name: "My Servo – Track & Trace",
    client: "Indian Oil Corporation Limited (IOCL)",
    icon: "ScanLine",
    description:
      "A tracking solution that follows products across seven plants in India through dispatch to distributors using QR codes.",
    points: [
      "Developed database layers for product tracking.",
      "Created complex SQL queries using joins, CTEs, temporary tables, UDFs, and stored procedures.",
      "Maintained database backup and recovery processes.",
      "Supported database reporting and optimization.",
    ],
    tech: ["MySQL", "SQL"],
  },
  {
    name: "Servo Dost – Loyalty Program",
    client: "Indian Oil Corporation Limited (IOCL)",
    icon: "Award",
    description: "A loyalty management system supporting mechanic rewards and customer engagement.",
    points: [
      "Developed MySQL queries, stored procedures, and views.",
      "Managed QR scanning and point calculation.",
      "Supported reward redemption and distributor mapping.",
      "Improved performance through indexing and execution plan analysis.",
    ],
    tech: ["MySQL", "SQL"],
  },
  {
    name: "Balmerol Connect+ – Loyalty Program",
    client: "Balmer Lawrie",
    icon: "Smartphone",
    description:
      "A mobile-based loyalty application that allows mechanics and consumers to scan and validate QR coupons for rewards.",
    points: [
      "Built database logic for mobile application functionality.",
      "Developed complex SQL queries and stored procedures.",
      "Generated performance and uptime reports.",
    ],
    tech: ["MySQL", "SQL"],
  },
];

export const certifications = [
  { name: "Complete Data Analyst Bootcamp: Basics to Advanced", issuer: "Udemy" },
  { name: "SQL Basic Certification", issuer: "HackerRank" },
  { name: "SQL Intermediate Certification", issuer: "HackerRank" },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  university: "AKTU",
  college: "Aligarh",
  year: "2024",
  cgpa: "7.1 / 10",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
