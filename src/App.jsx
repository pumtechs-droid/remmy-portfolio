
import { useEffect, useState } from "react";
import "./App.css";
import "./leadership.css";
import Contact from "./Contact";
import { institutionalLinks } from "./institutionalLinks";

/* =========================================
   PORTFOLIO DATA
========================================= */

const skills = [
  {
    title: "Programming",
    items: "Python, SQL, R, JavaScript, HTML, CSS",
  },
  {
    title: "Data Analytics",
    items: "Data cleaning, analysis, visualisation, statistical modelling and reporting",
  },
  {
    title: "Automation",
    items: "Python scripting, spreadsheet macros and workflow automation",
  },
  {
    title: "Data & Productivity Tools",
    items: "Excel, Power BI, Jupyter, Git and Google Sheets",
  },
  {
    title: "Web Development",
    items: "Website development, CMS and online service portals",
  },
  {
    title: "Business Analysis",
    items: "Requirements gathering, KPI tracking and insight reporting",
  },
];

const additionalSkills = [
  {
    title: "Engineering",
    description: "Technical drawing and circuit analysis",
  },
  {
    title: "Instrumentation",
    description: "Sensors, calibration and measurement",
  },
  {
    title: "Digital Media",
    description: "Graphic design and content editing",
  },
  {
    title: "Productivity",
    description: "MS Office, Google Workspace and Notion",
  },
];

const experience = [
  {
    role: "Research Consultant – Quantitative Data Analysis",
    organization: "WorldQuant BRAIN",
    organizationLink: institutionalLinks.worldQuantBrain,
    location: "Remote",
    points: [
      "Built and backtested alpha signals using financial datasets.",
      "Refined simulations through iterative model evaluation.",
      "Applied statistical reasoning to evaluate signal performance and risk.",
      "Documented research logic for reproducible analysis.",
    ],
  },
  {
    role: "Data & Digital Services Analyst",
    organization: "AYLA E-Service Hub",
    organizationLink: institutionalLinks.eServiceHub,
    location: "",
    points: [
      "Built spreadsheets and reports to track service requests and outcomes.",
      "Automated reporting workflows to reduce manual work.",
      "Supported clients through government and institutional portals.",
    ],
  },
  {
    role: "Data & Programs Volunteer",
    organization: "Africa's Young Leaders Association",
    organizationLink: institutionalLinks.africaYoungLeadersAssociation,
    location: "",
    points: [
      "Analysed participant data to shape youth initiatives.",
      "Maintained digital records and assets for association activities.",
      "Prepared summaries and visual reports for leadership and partners.",
    ],
  },
  {
    role: "Industrial Attachment",
    organization: "Technical University of Mombasa",
    organizationLink: institutionalLinks.technicalUniversityOfMombasa,
    isIndustrialAttachment: true,
    period: "May 2025 – August 2025",
    department: "Mechanical and Electrical Department",
    description:
      "Undertook industrial attachment in the Mechanical and Electrical Department as part of the practical training component of the BSEE programme. The placement provided exposure to engineering operations and workplace procedures, and an opportunity to apply engineering principles while developing technical and professional skills.",
    academicContext: {
      label:
        "Bachelor of Science in Electrical and Electronics Engineering (BSEE)",
      href: "#bsee",
    },
    responsibilitySections: [
      {
        title: "Departmental Engineering Operations",
        items: [
          {
            text: "Gained exposure to mechanical and electrical engineering operations and departmental working procedures.",
          },
          {
            text: "Became familiar with engineering equipment and systems, participated in relevant departmental technical activities, and applied engineering principles in practical settings.",
          },
        ],
      },
      {
        title: "Equipment, Maintenance & Safety",
        items: [
          {
            text: "Observed equipment inspection, operation, and maintenance practices, developing awareness of routine equipment care.",
          },
          {
            text: "Developed awareness of engineering safety procedures and workplace standards.",
          },
        ],
      },
      {
        title: "Technical Practice & Collaboration",
        items: [
          {
            text: "Gained exposure to technical documentation and reporting, and collaborated with departmental personnel.",
          },
        ],
      },
    ],
    skillsHeading: "Skills developed through practical exposure",
    skillsGained: [
      { text: "Mechanical and electrical engineering fundamentals" },
      { text: "Engineering equipment and systems awareness" },
      { text: "Technical observation and problem-solving" },
      { text: "Equipment inspection and maintenance awareness" },
      { text: "Practical application of engineering principles" },
      { text: "Technical documentation and reporting" },
      { text: "Workplace safety awareness" },
      { text: "Teamwork, communication, and professional discipline" },
    ],
  },
  {
    role: "Industrial Attachment",
    organization: "Kenya Power & Lighting Company Plc",
    organizationLink: institutionalLinks.kenyaPower,
    isIndustrialAttachment: true,
    period: "June 2026 – August 2026",
    description:
      "Undertook industrial attachment at Kenya Power & Lighting Company Plc, gaining practical exposure to electricity generation, electrical power systems, distribution infrastructure, maintenance, control, and electrical installation. A distinctive part of the experience was an off-grid power station generating electricity with diesel generator sets—not a conventional grid-connected generating station.",
    academicContext: {
      label:
        "Bachelor of Science in Electrical and Electronics Engineering (BSEE)",
      href: "#bsee",
    },
    responsibilitySections: [
      {
        title: "Power Generation — Off-Grid Diesel Generator Station",
        featured: true,
        items: [
          {
            text: "Gained exposure to diesel generator-based electricity generation in an off-grid power station and developed an understanding of diesel-powered generation principles.",
          },
          {
            text: "Became familiar with generator systems, generator equipment, supporting electrical systems, and their role in supplying electricity independently of the national grid.",
          },
          {
            text: "Developed awareness of power-generation operations, equipment availability, reliable electricity supply, and operational safety.",
          },
        ],
      },
      {
        title: "Line Section",
        items: [
          {
            text: "Gained exposure to electrical distribution infrastructure, line components, and distribution systems, including line inspection, maintenance, and safety practices.",
          },
        ],
      },
      {
        title: "Maintenance Section",
        items: [
          {
            text: "Gained exposure to electrical equipment maintenance and preventive and corrective maintenance principles, with awareness of equipment inspection, fault identification, and troubleshooting procedures.",
          },
        ],
      },
      {
        title: "Control Section",
        items: [
          {
            text: "Gained exposure to electrical system monitoring, control operations, and operational coordination, with awareness of power-system reliability and operational information.",
          },
        ],
      },
      {
        title: "Installation Section",
        items: [
          {
            text: "Gained exposure to electrical installation procedures, equipment connections, and installation safety, inspection, and testing principles.",
          },
        ],
      },
    ],
    skillsHeading: "Skills developed through practical exposure",
    skillsGained: [
      { text: "Diesel generator power-generation fundamentals" },
      { text: "Off-grid power-station operations awareness" },
      { text: "Electrical power-generation systems" },
      { text: "Electrical power-distribution fundamentals" },
      { text: "Electrical infrastructure awareness" },
      { text: "Electrical equipment inspection and maintenance awareness" },
      { text: "Preventive and corrective maintenance principles" },
      { text: "Electrical installation practices" },
      { text: "Electrical system monitoring and control awareness" },
      { text: "Fault identification and troubleshooting fundamentals" },
      { text: "Electrical safety and workplace procedures" },
      { text: "Technical reporting and documentation" },
      { text: "Teamwork and technical communication" },
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "E-SERVICE HUB & DIGITAL CYBER",
    officialSite: institutionalLinks.eServiceHub,
    category: "Digital Services & Technology Platform",
    featured: true,
    description:
      "A platform for digital administrative and student support, web development, software solutions, data analytics, business intelligence, digital innovation and consultancy.",
    overview:
      "E-SERVICE HUB & DIGITAL CYBER provides digital administrative and student support services alongside web development, software solutions, analytics, business intelligence, innovation and consultancy.",
    services: [
      "Digital administrative and student support services",
      "Web development and software solutions",
      "Data analytics and business intelligence",
      "Digital innovation and consultancy",
    ],
    tags: [
      "Digital Services",
      "Web Development",
      "Data Analytics",
      "Business Intelligence",
    ],
    github: "https://github.com/pumtechs-droid/eservice-web",
    demo: institutionalLinks.eServiceHub.url,
  },
  {
    number: "02",
    title: "AYLA — Official Website",
    officialSite: institutionalLinks.africaYoungLeadersAssociation,
    category: "Organisational Website",
    description:
      "A digital platform for Africa's Young Leaders Association, bringing its organisational identity, leadership, programmes and opportunities together.",
    overview:
      "Developed as part of the digital presence of Africa's Young Leaders Association (AYLA). The platform brings together information about the association, its leadership, membership, programmes, Global Academy, Reader's Guild, events and opportunities.",
    tags: [
      "Web Development",
      "Responsive Design",
      "Digital Solutions",
      "UI/UX",
    ],
    github: "https://github.com/pumtechs-droid/AYLA-WEB",
    demo: "https://aylaweb.netlify.app/",
  },
  {
    number: "03",
    title: "Canopy of Grace Foundation",
    officialSite: institutionalLinks.canopyOfGrace,
    category: "Nonprofit & Social Impact Website",
    description:
      "A digital platform supporting girls' dignity, menstrual health, education and empowerment.",
    overview:
      "A website project for Canopy of Grace Foundation, presenting its mission, programmes, stories and impact. The platform supports awareness, community engagement, donations and partnership opportunities.",
    tags: [
      "Web Development",
      "Responsive Design",
      "Social Impact",
      "UI/UX",
    ],
    github:
      "https://github.com/pumtechs-droid/canopy-of-grace-foundation",
    demo: "https://canopy-of-grace-foundation.vercel.app/",
  },
];

const education = [
  {
    id: "computer-science",
    title: "Bachelor of Science in Computer Science",
    level: "University programme",
    institution: institutionalLinks.universityOfThePeople.name,
    institutionLink: institutionalLinks.universityOfThePeople,
    studyDates: "2026 – 2030",
    academicStatus: "In Progress",
    focus:
      "Computer science, software development, computing technologies, data and digital innovation, and technology problem-solving.",
    type: "university",
  },
  {
    id: "bsee",
    title:
      "Bachelor of Science in Electrical and Electronics Engineering (BSEE)",
    level: "University programme",
    institution: institutionalLinks.technicalUniversityOfMombasa.name,
    institutionLink: institutionalLinks.technicalUniversityOfMombasa,
    studyDates: "2023 – 2028",
    academicStatus: "In Progress",
    focus:
      "Electrical and electronics engineering, engineering principles, technical problem-solving, electrical systems, and practical engineering experience.",
    type: "university",
  },
  {
    id: "kcse",
    title: "Kenya Certificate of Secondary Education (KCSE)",
    level: "Secondary education",
    institution: institutionalLinks.repairerChristianHighSchool.name,
    institutionLink: institutionalLinks.repairerChristianHighSchool,
    studyDates: null,
    academicStatus: "Completed",
    type: "secondary",
  },
];

const achievements = [
  {
    title:
      "From Problem to Plan: Identifying Business Opportunities and Making Strategic Recommendations",
    institution: "University of the People",
    type: "Certificate of Participation",
    date: "October 20, 2026",
    issuer: institutionalLinks.universityOfThePeople,
    verificationUrl:
      "https://api.certifier.io/portal/qr/95cdde88-a37b-4880-b34e-f5bd04c4c6db",
    documentUrl: "/certificates/business-opportunities-certificate.pdf",
    imageUrl: null,
  },
  {
    title:
      "Financial Literacy for Students: Budgeting, Saving, and Investing with Data",
    institution: "University of the People",
    type: "Certificate of Participation",
    date: "September 28, 2026",
    issuer: institutionalLinks.universityOfThePeople,
    verificationUrl: null,
    documentUrl: null,
    imageUrl:
      "/certificates/financial-literacy-for-students-certificate.png",
  },
];

const additionalRecognitions = [
  {
    number: "07",
    category: "LEADERSHIP APPOINTMENT",
    period: "Official Leadership Appointment",
    title: "Director of Operations and Administration",
    organization: institutionalLinks.youngAfricansNetwork,
    appointmentLetterDate: "25 November 2026",
    appointmentTerm: "1 December 2026 – 31 May 2027",
  },
  {
    number: "08",
    category: "RESEARCH FELLOWSHIP",
    period: "Fellowship Selection",
    title: "Selected Research Fellow",
    organization: institutionalLinks.homeOfResearch,
    programme: "Science, Technology and Innovation Research Fellowship",
    conclave: "Africa Young Researchers Conclave (AYRC)",
    duration: "Three months",
    linkedInUrl: institutionalLinks.homeOfResearch.linkedin,
    detail:
      "This is a fellowship selection, not a completed fellowship.",
  },
  {
    number: "09",
    category: "GLOBAL LEADERSHIP PROGRAMME",
    period: "2027 Generation — Selected Participant",
    title: "2027 Kectil Generation",
    organization: institutionalLinks.kectil,
    sponsor: institutionalLinks.malmarKnowlesFamilyFoundation,
    detail:
      "Accepted into the 2027 generation; programme participation is not yet complete.",
  },
];

const attributes = [
  "Continuous, self-driven learner",
  "Collaborative team player",
  "Disciplined and reliable",
  "Safety-conscious in technical work",
];

const socialLinks = [
  {
    label: "X",
    url: "https://x.com/Pumtechs",
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/yulezekwecheedozzie",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/pumtechs/",
  },
  {
    label: "GitHub",
    url: "https://github.com/pumtechs-droid",
  },
];

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Leadership", "#leadership"],
  ["Attributes", "#attributes"],
  ["Achievements", "#achievements"],
  ["Contact", "#contact"],
];

/* =========================================
   REUSABLE COMPONENTS
========================================= */

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

function OfficialLink({ link, children, className = "" }) {
  if (!link?.url) {
    return (
      <span className={`official-link-pending ${className}`}>
        {children}
        <span className="link-pending-note">
          Official website pending verification
        </span>
      </span>
    );
  }

  return (
    <a
      className={`official-link ${className}`}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function SocialLinks({ className = "" }) {
  return (
    <div className={`social-links ${className}`}>
      {socialLinks.map((social) => (
        <a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit my ${social.label} profile`}
        >
          {social.label}
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article
      className={`project-card ${
        project.featured ? "project-card-featured" : ""
      }`}
    >
      <div className="project-top">
        <span className="project-number">{project.number}</span>
        <span className="project-category">
          {project.category}
        </span>
      </div>

      <h3>
        {project.officialSite ? (
          <OfficialLink link={project.officialSite}>
            {project.title}
          </OfficialLink>
        ) : (
          project.title
        )}
      </h3>
      <p>{project.description}</p>

      {project.services && (
        <div className="project-services">
          <h4>Service areas</h4>
          <ul>
            {project.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div className="project-card-actions">
        <button
          type="button"
          className="project-details-button"
          onClick={() => onOpen(project)}
        >
          Explore Project <span>→</span>
        </button>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          GitHub ↗
        </a>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <article
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          type="button"
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          ×
        </button>

        <p className="eyebrow">
          FEATURED PROJECT {project.number}
        </p>

        <span className="project-category">
          {project.category}
        </span>

        <h2 id="project-modal-title">{project.title}</h2>

        <h3>Project Overview</h3>
        <p>{project.overview}</p>

        <h3>Technologies & Focus Areas</h3>

        {project.services && (
          <ul className="project-modal-services">
            {project.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        )}

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-modal-actions">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn primary"
          >
            View GitHub Repository ↗
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary"
            >
              View Live Website ↗
            </a>
          )}

          <button
            type="button"
            className="btn secondary"
            onClick={onClose}
          >
            Close Details
          </button>
        </div>
      </article>
    </div>
  );
}

/* =========================================
   MAIN APPLICATION
========================================= */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const closeMenu = () => setMenuOpen(false);

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="portfolio">
      {/* NAVIGATION */}

      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <img
            src="/logo.png"
            alt="Remmy Nyamwaya"
            width="144"
            height="54"
          />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={
            menuOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
        >
          {navigation.map(([label, link]) => (
            <a
              href={link}
              key={link}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* HERO */}

        <section className="hero" id="home">
          <div className="hero-layout">
            <div className="hero-content">
              <p className="eyebrow">
                WELCOME TO MY DIGITAL SPACE
              </p>

              <h1>
                REMMY
                <br />
                <span>NYAMWAYA</span>
              </h1>

              <h2>
                Data Analyst | Software Developer | Technology Innovator | Emerging Researcher
              </h2>

              <p className="hero-description">
                I work across data analytics, software development, technology
                innovation, research, digital transformation and leadership,
                using practical digital tools and analytical problem-solving
                to address real-world needs.
              </p>

              <p className="hero-specialities">
                DATA ANALYTICS · SOFTWARE DEVELOPMENT · TECHNOLOGY INNOVATION · RESEARCH · DIGITAL TRANSFORMATION · LEADERSHIP
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn primary">
                  Explore My Projects <span aria-hidden="true">↗</span>
                </a>

                <a href="#contact" className="btn secondary">
                  Let's Connect
                </a>

                <a
                  href="/remmy-cv.pdf"
                  download="Nyamwaya-Remmy-CV.pdf"
                  className="btn secondary"
                >
                  Download CV <span aria-hidden="true">↓</span>
                </a>
              </div>

              <SocialLinks className="hero-socials" />
            </div>

            <div className="hero-portrait">
              <div
                className="portrait-glow"
                aria-hidden="true"
              ></div>

              <img
                src="/remmy-watermark.jpeg"
                alt="Portrait of Nyamwaya Owino Okowa Remmy"
                fetchPriority="high"
              />

              <div className="portrait-caption">
                <h3>REMMY.</h3>
                <p>DATA · TECHNOLOGY · INNOVATION · LEADERSHIP</p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section className="section" id="about">
          <SectionHeading
            eyebrow="GET TO KNOW ME"
            title="About Me"
          />

          <div className="about-content">
            <p>
              I am Nyamwaya Owino Okowa Remmy, a multidisciplinary
              professional focused on data analytics, software
              development, technology innovation and emerging research.
            </p>

            <p>
              My interests include digital transformation, research,
              leadership and building practical technology solutions
              that make information and services more accessible.
            </p>

            <p>
              I bring an engineer's discipline, a strong learning
              drive and a safety-first mindset to every team.
              I am passionate about technology, innovation and
              using digital solutions to address real-world challenges.
            </p>
          </div>
        </section>

        {/* SKILLS */}

        <section className="section" id="skills">
          <SectionHeading
            eyebrow="WHAT I CAN DO"
            title="Technical Skills"
          />

          <div className="skills-grid">
            {skills.map((skill) => (
              <article
                className="skill-card"
                key={skill.title}
              >
                <h3>{skill.title}</h3>
                <p>{skill.items}</p>
              </article>
            ))}
          </div>

          <h3 className="subsection-title">
            Additional Skills
          </h3>

          <div className="skills-grid">
            {additionalSkills.map((skill) => (
              <article
                className="skill-card"
                key={skill.title}
              >
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}

        <section className="section" id="projects">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Featured Projects"
          />

          <p className="projects-intro">
            A selection of digital platforms, organisational
            projects and technology initiatives from my
            development journey. Explore each project to
            learn more and visit its live website.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.number}
                project={project}
                onOpen={setSelectedProject}
              />
            ))}
          </div>

          <div className="github-more">
            <a
              href="https://github.com/pumtechs-droid"
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary"
            >
              Explore All GitHub Projects ↗
            </a>
          </div>
        </section>

        {/* EXPERIENCE */}

        <section className="section" id="experience">
          <SectionHeading
            eyebrow="MY PROFESSIONAL JOURNEY"
            title="Professional Experience"
          />

          <div className="experience-list">
            {experience.map((item) => (
              <article
                className={`experience-card ${
                  item.isIndustrialAttachment
                    ? "industrial-attachment-card"
                    : ""
                }`}
                key={`${item.role}-${item.organization}`}
              >
                <div className="experience-heading">
                  <div>
                    <h3>{item.role}</h3>
                    <h4>
                      {item.organizationLink ? (
                        <OfficialLink link={item.organizationLink}>
                          {item.organization}
                        </OfficialLink>
                      ) : (
                        item.organization
                      )}
                    </h4>
                  </div>

                  {item.location && (
                    <span>{item.location}</span>
                  )}
                </div>

                {item.description && (
                  <p className="experience-description">
                    {item.description}
                  </p>
                )}

                {(item.period ||
                  item.department) && (
                  <div className="experience-meta-grid">
                    {item.period && (
                      <p>
                        <strong>Attachment period</strong>
                        <span>{item.period}</span>
                      </p>
                    )}
                    {item.department && (
                      <p>
                        <strong>Department</strong>
                        <span>{item.department}</span>
                      </p>
                    )}
                  </div>
                )}

                {item.academicContext && (
                  <p className="experience-academic-context">
                    <strong>Academic connection</strong>
                    <a href={item.academicContext.href}>
                      {item.academicContext.label}
                    </a>
                  </p>
                )}

                {item.responsibilitySections?.length > 0 && (
                  <div className="experience-responsibilities">
                    <h5 className="experience-subheading">
                      Responsibilities
                    </h5>
                    <div
                      className={`experience-responsibility-grid ${
                        item.responsibilitySections.length === 1
                          ? "experience-responsibility-grid-single"
                          : ""
                      }`}
                    >
                      {item.responsibilitySections.map((section) => (
                        <div
                          className={`experience-responsibility-group ${
                            section.featured
                              ? "experience-responsibility-group-featured"
                              : ""
                          }`}
                          key={section.title}
                        >
                          <h6>{section.title}</h6>
                          <ul>
                            {section.items.map((responsibility) => (
                              <li
                                className={
                                  responsibility.pending
                                    ? "editable-placeholder"
                                    : ""
                                }
                                key={responsibility.text}
                              >
                                {responsibility.text}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {item.points?.length > 0 && (
                  <>
                    {item.isIndustrialAttachment && (
                      <h5 className="experience-subheading">
                        Responsibilities
                      </h5>
                    )}
                    <ul>
                      {item.points.map((point) => (
                        <li
                          className={
                            item.isIndustrialAttachment
                              ? "editable-placeholder"
                              : ""
                          }
                          key={point}
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {item.technicalSkills?.length > 0 && (
                  <div className="experience-skills">
                    <strong>Technical skills and equipment</strong>
                    <ul>
                      {item.technicalSkills.map((skill) => (
                        <li
                          className={skill.pending ? "editable-placeholder" : ""}
                          key={skill.text}
                        >
                          {skill.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.skillsGained?.length > 0 && (
                  <div className="experience-skills">
                    <strong>{item.skillsHeading || "Skills gained"}</strong>
                    <ul>
                      {item.skillsGained.map((skill) => (
                        <li
                          className={skill.pending ? "editable-placeholder" : ""}
                          key={skill.text}
                        >
                          {skill.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}

        <section className="section" id="education">
          <SectionHeading
            eyebrow="MY ACADEMIC JOURNEY"
            title="Education"
          />

          <div className="education-grid">
            {education.map((item) => (
              <article
                className={`education-card ${
                  item.type === "secondary" ? "education-secondary" : ""
                }`}
                id={item.id}
                key={item.title}
              >
                <p className="education-level">{item.level}</p>
                <h3>{item.title}</h3>
                {item.focus && (
                  <p className="education-focus">
                    <strong>Related interests</strong>
                    {item.focus}
                  </p>
                )}

                <div className="education-details">
                  <p>
                    <strong>Institution</strong>
                    <OfficialLink link={item.institutionLink}>
                      {item.institution}
                    </OfficialLink>
                  </p>

                  {item.studyDates && (
                    <p>
                      <strong>Study dates</strong>
                      <span>{item.studyDates}</span>
                    </p>
                  )}

                  <p>
                    <strong>Academic status</strong>
                    <span>{item.academicStatus}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* LEADERSHIP */}

        <section className="section leadership-section" id="leadership">
          <SectionHeading
            eyebrow="LEADERSHIP, RESEARCH & GLOBAL RECOGNITION"
            title="Leadership, Research & Global Recognition"
          />

          <div className="leadership-intro">
            <p className="leadership-tagline">
              Leading with purpose. Building with technology. Creating impact.
            </p>
            <p>
              I am passionate about technology, strategic communication,
              youth empowerment and community development. My leadership
              journey brings together executive responsibility, civic
              engagement, academic representation and service.
            </p>
          </div>

          <div className="leadership-pillars">
            <article className="leadership-pillar">
              <span className="leadership-pillar-number">01</span>
              <h3>Technology & Innovation</h3>
              <p>Building and guiding practical digital solutions.</p>
            </article>

            <article className="leadership-pillar">
              <span className="leadership-pillar-number">02</span>
              <h3>Strategic Communication</h3>
              <p>Supporting organisational communication and public relations.</p>
            </article>

            <article className="leadership-pillar">
              <span className="leadership-pillar-number">03</span>
              <h3>Youth Leadership</h3>
              <p>Encouraging youth participation, representation and development.</p>
            </article>

            <article className="leadership-pillar">
              <span className="leadership-pillar-number">04</span>
              <h3>Community Service</h3>
              <p>Contributing to collaboration and community initiatives.</p>
            </article>
          </div>

          <div className="leadership-roles-heading">
            <p className="eyebrow">POSITIONS OF RESPONSIBILITY</p>
            <h3>My Leadership Journey</h3>
            <p>
              A collection of executive, technology, youth, civic and academic
              leadership roles.
            </p>
          </div>

          <div className="leadership-grid">
            <article className="leadership-card leadership-featured">
              <div className="leadership-card-top">
                <span className="leadership-number">01</span>
                <span className="leadership-period">Executive Leadership</span>
              </div>

              <p className="leadership-category">EXECUTIVE & TECHNOLOGY</p>

              <h3>
                Executive Director of Communications & Public Relations
                and Chief Technology Officer (CTO)
              </h3>

              <h4>
                <OfficialLink
                  link={institutionalLinks.africaYoungLeadersAssociation}
                >
                  Africa's Young Leaders Association (AYLA)
                </OfficialLink>
              </h4>

              <p>
                Serving in executive communications and technology leadership,
                bringing together organisational communication, public
                relations and digital strategy.
              </p>

              <ul>
                <li>Providing leadership in communications and public relations.</li>
                <li>Guiding technology initiatives and digital development.</li>
                <li>Supporting the organisation's programmes and digital presence.</li>
              </ul>
            </article>

            <article className="leadership-card">
              <div className="leadership-card-top">
                <span className="leadership-number">02</span>
                <span className="leadership-period">Technology Leadership</span>
              </div>

              <p className="leadership-category">TECHNOLOGY & INNOVATION</p>
              <h3>Chief Technology Officer (CTO)</h3>
              <h4>
                <OfficialLink link={institutionalLinks.canopyOfGrace}>
                  Canopy of Grace Foundation
                </OfficialLink>
              </h4>

              <p>
                Contributing technology leadership to a foundation focused on
                community impact and social development.
              </p>

              <ul>
                <li>Providing technology direction and support.</li>
                <li>Supporting digital platforms and technology initiatives.</li>
                <li>Contributing to the foundation's digital development.</li>
              </ul>
            </article>

            <article className="leadership-card">
              <div className="leadership-card-top">
                <span className="leadership-number">03</span>
                <span className="leadership-period">Youth Leadership</span>
              </div>

              <p className="leadership-category">FAITH & COMMUNITY</p>
              <h3>Youths Chairperson</h3>
              <h4>
                <OfficialLink
                  link={institutionalLinks.revivalSpringsJoyOfLoveChurch}
                >
                  Revival Springs Joy of Love Church
                </OfficialLink>
              </h4>

              <p>
                Serving in youth leadership, with a focus on participation,
                coordination, fellowship and the development of young people.
              </p>

              <ul>
                <li>Representing and supporting the youth community.</li>
                <li>Encouraging youth participation and teamwork.</li>
                <li>Supporting youth activities and engagement.</li>
              </ul>
            </article>

            <article className="leadership-card">
              <div className="leadership-card-top">
                <span className="leadership-number">04</span>
                <span className="leadership-period">2025</span>
              </div>

              <p className="leadership-category">CIVIC & POLITICAL ENGAGEMENT</p>
              <h3>Youth MCA Aspirant – Ziwa La Ng'ombe Ward</h3>
              <h4>
                <OfficialLink link={institutionalLinks.jumuiyaYaVijanaWaPwani}>
                  Jumuiya ya Vijana wa Pwani
                </OfficialLink>
              </h4>

              <p>
                Participated in youth-focused civic and political engagement
                as an aspirant for youth representation in Ziwa La Ng'ombe Ward.
              </p>

              <ul>
                <li>Promoting youth participation in civic leadership.</li>
                <li>Advocating for youth voices and representation.</li>
                <li>Engaging with community leadership conversations.</li>
              </ul>
            </article>

            <article className="leadership-card">
              <div className="leadership-card-top">
                <span className="leadership-number">05</span>
                <span className="leadership-period">Appointed</span>
              </div>

              <p className="leadership-category">YOUTH & COMMUNITY REPRESENTATION</p>
              <h3>Appointed Liaison Board Member</h3>
              <h4>
                <OfficialLink link={institutionalLinks.kabilaLaVijanaNyali}>
                  Kabila la Vijana – Nyali Sub-County
                </OfficialLink>
              </h4>

              <p>
                Appointed to the liaison board, contributing to youth
                representation, communication and coordination at sub-county level.
              </p>

              <ul>
                <li>Supporting liaison and stakeholder communication.</li>
                <li>Contributing to youth coordination and representation.</li>
                <li>Encouraging collaboration on youth-related matters.</li>
              </ul>
            </article>

            <article className="leadership-card">
              <div className="leadership-card-top">
                <span className="leadership-number">06</span>
                <span className="leadership-period">2023 Cohort</span>
              </div>

              <p className="leadership-category">ACADEMIC LEADERSHIP</p>
              <h3>Assistant Class Representative</h3>

              <h4>
                BSEE – 2023 Cohort,{" "}
                <OfficialLink
                  link={institutionalLinks.technicalUniversityOfMombasa}
                >
                  Technical University of Mombasa (TUM)
                </OfficialLink>
              </h4>

              <p>
                Supporting student representation and class communication
                within the BSEE 2023 cohort.
              </p>

              <ul>
                <li>Assisting with class coordination.</li>
                <li>Supporting communication among students.</li>
                <li>Assisting in representing class matters.</li>
              </ul>
            </article>
            {additionalRecognitions.map((recognition) => (
              <article
                className="leadership-card"
                key={recognition.number}
              >
                <div className="leadership-card-top">
                  <span className="leadership-number">
                    {recognition.number}
                  </span>
                  <span className="leadership-period">
                    {recognition.period}
                  </span>
                </div>

                <p className="leadership-category">
                  {recognition.category}
                </p>
                <h3>{recognition.title}</h3>
                <h4>
                  <OfficialLink link={recognition.organization}>
                    {recognition.organization.name}
                  </OfficialLink>
                </h4>
                {recognition.appointmentLetterDate && (
                  <p>
                    <strong>Appointment letter dated:</strong>{" "}
                    {recognition.appointmentLetterDate}
                  </p>
                )}
                {recognition.appointmentTerm && (
                  <p>
                    <strong>Appointment term:</strong>{" "}
                    {recognition.appointmentTerm}
                  </p>
                )}
                {recognition.programme && (
                  <p>
                    <strong>Fellowship:</strong>{" "}
                    <OfficialLink link={institutionalLinks.homeOfResearch}>
                      {recognition.programme}
                    </OfficialLink>
                  </p>
                )}
                {recognition.conclave && (
                  <p>
                    <strong>Programme:</strong>{" "}
                    <OfficialLink link={institutionalLinks.homeOfResearch}>
                      {recognition.conclave}
                    </OfficialLink>
                  </p>
                )}
                {recognition.duration && (
                  <p>
                    <strong>Duration:</strong> {recognition.duration}
                  </p>
                )}
                {recognition.linkedInUrl && (
                  <p>
                    <a
                      className="official-link"
                      href={recognition.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Home of Research on LinkedIn
                      <span aria-hidden="true">↗</span>
                    </a>
                  </p>
                )}
                {recognition.sponsor && (
                  <p>
                    <strong>Programme sponsor:</strong>{" "}
                    <OfficialLink link={recognition.sponsor}>
                      {recognition.sponsor.name}
                    </OfficialLink>
                  </p>
                )}
                {recognition.detail && <p>{recognition.detail}</p>}
              </article>
            ))}
          </div>

          <div className="leadership-philosophy">
            <p className="eyebrow">MY LEADERSHIP PHILOSOPHY</p>

            <h3>
              Leadership is not just about holding a position.
              It is about service, responsibility and making a difference.
            </h3>

            <p>
              I believe leadership should create opportunities, bring people
              together and turn ideas into meaningful action. Through
              technology, communication, civic participation and youth
              engagement, I aim to contribute to positive and sustainable
              community development.
            </p>
          </div>
        </section>

        {/* PERSONAL ATTRIBUTES */}

        <section className="section" id="attributes">
          <SectionHeading
            eyebrow="HOW I WORK"
            title="Personal Attributes"
          />

          <div className="attributes-grid">
            {attributes.map((attribute) => (
              <div key={attribute}>
                {attribute}
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}

        <section className="section" id="achievements">
          <SectionHeading
            eyebrow="LEARNING & DEVELOPMENT"
            title="Achievements & Certificates"
          />

          <div className="projects-grid">
            {achievements.map((achievement) => (
              <article
                className="project-card"
                key={achievement.title}
              >
                <span className="achievement-label">
                  CERTIFICATE
                </span>

                <h3>{achievement.title}</h3>

                <p>
                  <OfficialLink link={achievement.issuer}>
                    {achievement.institution}
                  </OfficialLink>
                  {" · "}
                  {achievement.type}
                </p>

                <p className="achievement-date">
                  {achievement.date}
                </p>
                {achievement.imageUrl && (
                  <img
                    className="achievement-image"
                    src={achievement.imageUrl}
                    alt={`${achievement.title} certificate`}
                    loading="lazy"
                  />
                )}
                <div className="achievement-links">
                  {achievement.verificationUrl && (
                    <a
                      href={achievement.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verify credential <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {achievement.documentUrl && (
                    <a
                      href={achievement.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View certificate <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <Contact />
      </main>

      {/* PROJECT DETAILS MODAL */}

      <ProjectModal
        project={selectedProject}
        onClose={closeProject}
      />

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="logo">
          <img
            src="/logo.png"
            alt="Remmy Nyamwaya"
            width="144"
            height="54"
          />
        </a>

        <p>
          © 2026. Nyamwaya Owino
          Okowa Remmy. All rights reserved.
        </p>

        <p>
          Built with curiosity, creativity and code.
        </p>

        <SocialLinks className="footer-socials" />

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
