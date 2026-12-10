import { institutionalLinks } from "./institutionalLinks";

export const profile = {
  name: "Nyamwaya Okowa Remmy",
  displayName: "Remmy Nyamwaya",
  headline: "Data Analyst | Software Developer | Technology Innovator | Emerging Researcher",
  introduction:
    "I combine analytical thinking, software development, engineering perspectives, research, and leadership to build practical digital solutions and contribute to meaningful technological and social impact.",
  biography: [
    "I am an emerging technology professional with interests across data analytics, software development, computer science, and electrical and electronics engineering.",
    "I enjoy using analytical problem-solving and digital tools to make information more useful and build practical web experiences. My interests also include research, innovation, digital transformation, and the thoughtful use of emerging technologies.",
    "Through leadership and organizational involvement, I continue to develop my communication, collaboration, and operational skills while looking for opportunities to contribute to useful technology and positive social impact.",
  ],
  portrait: "/remmy-watermark.jpeg",
  cv: "/remmy-cv.pdf",
};

export const socialLinks = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/pumtechs/",
  },
  {
    label: "GitHub",
    url: "https://github.com/pumtechs-droid",
  },
];

export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Expertise", "expertise"],
  ["Projects", "projects"],
  ["Leadership & Research", "recognition"],
  ["Education", "education"],
  ["Certifications", "certifications"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

export const expertise = [
  {
    title: "Data Analytics & Business Intelligence",
    items: [
      "Microsoft Excel",
      "Data cleaning and preparation",
      "Statistical analysis",
      "Data visualization",
      "Business intelligence",
      "Power BI",
    ],
  },
  {
    title: "Software & Web Development",
    items: [
      "Web application development",
      "Frontend development",
      "Backend development",
      "Database management",
      "API integration",
      "Software design and problem solving",
    ],
  },
  {
    title: "Technology & Engineering",
    items: [
      "Computer science",
      "Electrical and electronics engineering",
      "Digital systems",
      "Technology innovation",
      "Emerging technologies",
    ],
  },
  {
    title: "Research & Innovation",
    items: [
      "Research and analytical writing",
      "Research collaboration",
      "Evidence-based problem solving",
      "Innovation and technology development",
    ],
  },
  {
    title: "Leadership & Administration",
    items: [
      "Organizational operations",
      "Administration",
      "Communication and public relations",
      "Team collaboration",
      "Project coordination",
    ],
  },
];

export const projects = [
  {
    name: "E-SERVICE HUB & DIGITAL CYBER",
    category: "Digital Services Platform",
    status: "Live",
    role: "Builder and developer",
    description:
      "A digital service platform designed to provide accessible, efficient, reliable, and affordable digital administrative, student-support, and technology services.",
    services: [
      "Student support services",
      "Education and government-service assistance, including HELB, KUCCPS, KMTC, and TVET-related support",
      "Online applications, forms, and document support",
      "Web design and software development",
      "Data analytics and business intelligence",
      "Digital consultancy and innovation",
    ],
    image: null,
    technologies: [],
    serviceOrganizations: [
      "helb",
      "kuccps",
      "kmtc",
      "tveta",
    ],
    overview:
      "Built to make digital administrative and technology support easier to access. The service areas include student support, online applications and documents, web development, analytics, and digital consultancy.",
    website: institutionalLinks.eServiceHub.url,
    github: "https://github.com/pumtechs-droid/eservice-web",
  },
  {
    name: "Africa's Young Leaders Association Website",
    category: "Organizational Website",
    status: "Live",
    description:
      "A public-facing website for the Africa's Young Leaders Association, with information about its organization, programmes, leadership, and opportunities.",
    image: null,
    technologies: [],
    website: institutionalLinks.africaYoungLeadersAssociation.url,
    github: "https://github.com/pumtechs-droid/AYLA-WEB",
  },
  {
    name: "Canopy of Grace Foundation Website",
    category: "Nonprofit Website",
    status: "Live",
    description:
      "A website presenting the foundation's mission, programmes, stories, and opportunities for community engagement.",
    image: null,
    technologies: [],
    website: institutionalLinks.canopyOfGrace.url,
  },
];

export const recognitions = [
  {
    organization: "youngAfricansNetwork",
    kind: "Official leadership appointment",
    title: "Director of Operations and Administration",
    status: "Official Appointment",
    appointmentDate: "25 November 2026",
    startDate: "2026-12-01",
    endDate: "2027-05-31",
    term: "Six months",
    signedBy: "Emmanuel Mwori, President, Young Africans Network",
    mission:
      "Empowering young Africans through education, skills development, mentorship, and opportunities for positive change.",
  },
  {
    organization: "homeOfResearch",
    kind: "Research fellowship selection",
    title: "Science, Technology and Innovation Research Fellowship",
    programme: "Africa Young Researchers Conclave (AYRC)",
    status: "Officially Selected Participant",
    duration: "Three months",
    description:
      "A Pan-African initiative intended to advance research capacity, mentorship, collaboration, and innovation among emerging African researchers.",
    note:
      "The participant programme calendar outlines programme structure, activities, monthly deliverables, and participation expectations.",
  },
  {
    organization: "kectil",
    kind: "Programme acceptance",
    title: "2027 Kectil Generation",
    status: "Selected Participant",
    description:
      "Selected to join the 2027 Kectil Generation, a global community of emerging leaders committed to authentic leadership, collaboration, and positive change.",
    sponsor: "malmarKnowlesFamilyFoundation",
    participation:
      "Participation expectations include assignments, webinars, programme activities, and supporting fellow 2027 Kectil colleagues.",
  },
];

export const education = [
  {
    title: "Electrical and Electronics Engineering Studies",
    status: "In progress",
  },
  {
    title: "Computer Science Studies",
    status: "In progress",
  },
  {
    title: "Kenya Secondary School Leaving Certificate",
    institution: "repairerChristianHighSchool",
    status: "Completed · 2022",
  },
];

export const certifications = [
  {
    title:
      "From Problem to Plan: Identifying Business Opportunities and Making Strategic Recommendations",
    institution: "universityOfThePeople",
    category: "Certificate of Participation",
    dateIssued: "11 November 2026",
    eventDate: "20 October 2026",
    credentialId: "95cdde88-a37b-4880-b34e-f5bd04c4c6db",
    expirationDate: null,
    verificationUrl:
      "https://api.certifier.io/portal/qr/95cdde88-a37b-4880-b34e-f5bd04c4c6db",
    document: "/certificates/business-opportunities-certificate.pdf",
    certificateImage: null,
    status: "Completed",
  },
  {
    title:
      "Financial Literacy for Students: Budgeting, Saving, and Investing with Data",
    institution: "universityOfThePeople",
    category: "Certificate of Participation",
    dateIssued: null,
    eventDate: "28 September 2026",
    expirationDate: null,
    credentialId: null,
    verificationUrl: null,
    document: null,
    certificateImage:
      "/certificates/financial-literacy-for-students-certificate.png",
    status: "Completed",
  },
];

export const experience = [];

export const research = {
  interests: [
    "Data analytics and business intelligence",
    "Software development and digital transformation",
    "Electrical and electronics engineering",
    "Artificial intelligence and emerging technologies",
    "Research, innovation, and evidence-based problem solving",
  ],
  publications: [],
};

export const contact = {
  email: null,
  formEndpoint: "https://formspree.io/f/maeoyonr",
};
