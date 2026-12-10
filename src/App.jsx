import { useEffect, useState } from "react";
import "./App.css";
import Contact from "./Contact";
import { institutionalLinks } from "./institutionalLinks";
import {
  certifications,
  education,
  expertise,
  experience,
  navigation,
  projects,
  profile,
  recognitions,
  research,
  socialLinks,
} from "./portfolioData";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function SiteLink({ institution, children, className = "" }) {
  const details =
    typeof institution === "string"
      ? institutionalLinks[institution]
      : institution;

  if (!details) return children;

  if (!details.url) {
    return (
      <span className={`site-link-pending ${className}`}>
        {children || details.name}
        <span className="pending-note">Official website pending verification</span>
      </span>
    );
  }

  return (
    <a
      className={`site-link ${className}`}
      href={details.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children || details.name}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

function SocialLinks({ className = "" }) {
  return (
    <div className={`social-links ${className}`}>
      {socialLinks.map((social) => (
        <a
          href={social.url}
          key={social.label}
          target="_blank"
          rel="noopener noreferrer"
        >
          {social.label}
          <span aria-hidden="true"> ↗</span>
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      {project.image ? (
        <div className="project-preview project-preview-image">
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            loading="lazy"
            width="720"
            height="405"
          />
        </div>
      ) : (
        <div className="project-preview">
          <span className="project-preview-category">{project.category}</span>
          <span className="project-preview-label">Project preview not supplied</span>
        </div>
      )}
      <div className="project-card-content">
        <div className="card-meta">
          <span>{project.category}</span>
          <span className="status-tag">{project.status}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        {project.role && (
          <p className="project-role">
            <strong>Role:</strong> {project.role}
          </p>
        )}

        {project.services && (
          <div className="project-services">
            <h4>Service areas</h4>
            <ul>
              {project.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
            <p className="project-related-links">
              Related official sites:{" "}
              {project.serviceOrganizations.map((organization, index) => (
                <span key={organization}>
                  {index > 0 && ", "}
                  <SiteLink institution={organization}>
                    {institutionalLinks[organization].name}
                  </SiteLink>
                </span>
              ))}
            </p>
          </div>
        )}

        {project.overview && <p>{project.overview}</p>}
        {project.technologies?.length > 0 && (
          <ul className="technology-list" aria-label="Technologies used">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}

        <div className="card-actions">
          <a
            className="text-link"
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live project <span aria-hidden="true">↗</span>
          </a>
          {project.github && (
            <a
              className="text-link"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub repository <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function RecognitionCard({ recognition, now }) {
  const institution = institutionalLinks[recognition.organization];
  const appointmentStart = recognition.startDate
    ? new Date(`${recognition.startDate}T00:00:00`)
    : null;
  const appointmentEnd = recognition.endDate
    ? new Date(`${recognition.endDate}T23:59:59`)
    : null;
  const appointmentActive =
    now && appointmentStart && appointmentEnd
      ? now >= appointmentStart && now <= appointmentEnd
      : false;
  const appointmentUpcoming =
    now && appointmentStart && appointmentEnd ? now < appointmentStart : false;
  const appointmentCompleted =
    now && appointmentEnd ? now > appointmentEnd : false;

  return (
    <article className="recognition-card">
      <div className="recognition-card-heading">
        <p className="eyebrow">{recognition.kind}</p>
        <span
          className={`recognition-status${appointmentActive ? " is-current" : ""}`}
        >
          {appointmentActive
            ? "Current appointment"
            : appointmentUpcoming
              ? "Appointment scheduled"
              : appointmentCompleted
                ? "Term completed"
              : recognition.status}
        </span>
      </div>

      <h3>{recognition.title}</h3>
      {recognition.programme && (
        <h4 className="recognition-programme">
          <SiteLink
            institution={recognition.programmeInstitution || recognition.organization}
          >
            {recognition.programme}
          </SiteLink>
        </h4>
      )}
      <p className="recognition-organization">
        <SiteLink institution={institution}>{institution.name}</SiteLink>
      </p>

      {recognition.description && <p>{recognition.description}</p>}
      {recognition.mission && (
        <p>
          <strong>Organization mission:</strong> {recognition.mission}
        </p>
      )}

      <dl className="recognition-details">
        {recognition.appointmentDate && (
          <div>
            <dt>Appointment date</dt>
            <dd>{recognition.appointmentDate}</dd>
          </div>
        )}
        {recognition.startDate && recognition.endDate && (
          <div>
            <dt>Effective period</dt>
            <dd>
              {new Date(`${recognition.startDate}T00:00:00`).toLocaleDateString(
                "en-GB",
                { day: "numeric", month: "long", year: "numeric" },
              )}{" "}
              –{" "}
              {new Date(`${recognition.endDate}T00:00:00`).toLocaleDateString(
                "en-GB",
                { day: "numeric", month: "long", year: "numeric" },
              )}
            </dd>
          </div>
        )}
        {recognition.term && (
          <div>
            <dt>Term</dt>
            <dd>{recognition.term}</dd>
          </div>
        )}
        {recognition.duration && (
          <div>
            <dt>Programme duration</dt>
            <dd>{recognition.duration}</dd>
          </div>
        )}
        {recognition.signedBy && (
          <div>
            <dt>Appointment letter signed by</dt>
            <dd>{recognition.signedBy}</dd>
          </div>
        )}
      </dl>

      {recognition.note && <p className="recognition-note">{recognition.note}</p>}
      {recognition.participation && (
        <p className="recognition-note">{recognition.participation}</p>
      )}
      {recognition.sponsor && (
        <p className="recognition-note">
          Hosted by{" "}
          <SiteLink institution={recognition.sponsor}>
            {institutionalLinks[recognition.sponsor].name}
          </SiteLink>
          .
        </p>
      )}

      {recognition.organization === "homeOfResearch" && institution.linkedin && (
        <a
          className="text-link"
          href={institution.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          Home of Research on LinkedIn <span aria-hidden="true">↗</span>
        </a>
      )}
      {institution.email && (
        <a className="text-link" href={institution.email}>
          Contact Young Africans Network
        </a>
      )}
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [now, setNow] = useState(null);

  useEffect(() => {
    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.1, 0.3, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateTime = () => setNow(new Date());
    updateTime();
    const timer = window.setInterval(updateTime, 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}>
            <span>REMMY</span>
            <small>NYAMWAYA</small>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>

          <nav
            className={`primary-navigation${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigation.map(([label, id]) => (
              <a
                href={`#${id}`}
                key={id}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section-anchor" id="home">
          <div className="hero-inner page-container">
            <div className="hero-copy">
              <p className="eyebrow">Technology · Analysis · Innovation</p>
              <h1>
                {profile.displayName}
                <span className="hero-rule" aria-hidden="true" />
              </h1>
              <p className="hero-headline">{profile.headline}</p>
              <p className="hero-introduction">{profile.introduction}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  View my work <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-outline" href="#contact">
                  Contact me
                </a>
                {profile.cv && (
                  <a
                    className="button button-quiet"
                    href={profile.cv}
                    download="Remmy-Nyamwaya-CV.pdf"
                  >
                    Download CV <span aria-hidden="true">↓</span>
                  </a>
                )}
              </div>
              <SocialLinks className="hero-socials" />
            </div>

            <figure className="hero-portrait">
              <img
                src={profile.portrait}
                alt="Portrait of Remmy Nyamwaya"
                width="900"
                height="1600"
                fetchPriority="high"
              />
              <figcaption>Nyamwaya Okowa Remmy</figcaption>
            </figure>
          </div>
          <div className="hero-index" aria-hidden="true">01 / PROFILE</div>
        </section>

        <section className="content-section section-anchor" id="about">
          <div className="page-container">
            <SectionHeading
              eyebrow="01 — PROFILE"
              title="About me"
              description="A multidisciplinary perspective shaped by technology, analysis, engineering, research, and service."
            />
            <div className="about-layout">
              <div className="about-lead">
                <p>
                  I am an emerging technology professional building a foundation
                  across data, software, engineering, and research.
                </p>
              </div>
              <div className="about-copy">
                {profile.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section section-alt section-anchor" id="expertise">
          <div className="page-container">
            <SectionHeading
              eyebrow="02 — CAPABILITIES"
              title="Professional expertise"
              description="Areas of practice and ongoing development, presented without proficiency scores or unsupported seniority claims."
            />
            <div className="expertise-grid">
              {expertise.map((group, index) => (
                <article className="expertise-card" key={group.title}>
                  <span className="card-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>
                        {item === "Power BI" || item === "Microsoft Excel" ? (
                          <SiteLink
                            institution={
                              item === "Power BI"
                                ? "microsoftPowerBi"
                                : "microsoftExcel"
                            }
                          >
                            {item}
                          </SiteLink>
                        ) : (
                          item
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-anchor" id="projects">
          <div className="page-container">
            <SectionHeading
              eyebrow="03 — SELECTED WORK"
              title="Featured projects"
              description="Digital platforms and practical web experiences. Project previews are not shown where no approved screenshot has been supplied."
            />
            <div className="projects-list">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  featured={index === 0}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          className="content-section section-alt section-anchor"
          id="recognition"
        >
          <div className="page-container">
            <SectionHeading
              eyebrow="04 — APPOINTMENTS & SELECTIONS"
              title="Leadership, Research & Global Recognition"
              description="Current appointments, fellowship selections, and programme acceptances are clearly distinguished from completed qualifications."
            />
            <div className="recognition-grid">
              {recognitions.map((recognition) => (
                <RecognitionCard
                  key={`${recognition.organization}-${recognition.title}`}
                  recognition={recognition}
                  now={now}
                />
              ))}
            </div>

            <div className="research-panel">
              <div>
                <p className="eyebrow">RESEARCH & INNOVATION</p>
                <h3>Areas of interest</h3>
                <ul className="interest-list">
                  {research.interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>
              <div className="research-empty">
                <h3>Publications & research outputs</h3>
                <p>
                  No research collaborations, publications, working papers,
                  conference participation, or research outputs have been
                  supplied for publication here yet.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section section-anchor" id="education">
          <div className="page-container">
            <SectionHeading
              eyebrow="05 — EDUCATION"
              title="Education"
              description="Studies and completed education, without assigning an unconfirmed institution or degree."
            />
            <div className="education-list">
              {education.map((item) => (
                <article className="education-card" key={item.title}>
                  <span className="education-mark" aria-hidden="true" />
                  <div>
                    <p className="card-meta">{item.status}</p>
                    <h3>{item.title}</h3>
                    {item.institution && (
                      <p>
                        <SiteLink institution={item.institution}>
                          {institutionalLinks[item.institution].name}
                        </SiteLink>
                      </p>
                    )}
                    {item.document && (
                      <a
                        className="text-link document-link"
                        href={item.document}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View leaving certificate <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="content-section section-alt section-anchor"
          id="certifications"
        >
          <div className="page-container">
            <SectionHeading
              eyebrow="06 — CONTINUOUS LEARNING"
              title="Certifications & professional development"
              description="Completed participation certificates are shown separately from formal professional certifications."
            />
            {certifications.length > 0 ? (
              <div className="certification-grid">
                {certifications.map((certificate) => {
                  const provider = institutionalLinks[certificate.institution];
                  return (
                    <article
                      className="certification-card"
                      key={certificate.title}
                    >
                      <div className="card-meta">
                        <span>{certificate.category}</span>
                        <span className="status-tag">{certificate.status}</span>
                      </div>
                      <h3>{certificate.title}</h3>
                      <p className="certification-provider">
                        Issuer: <SiteLink institution={provider}>{provider.name}</SiteLink>
                      </p>
                      <dl className="credential-details">
                        {certificate.dateIssued && (
                          <div>
                            <dt>Date issued</dt>
                            <dd>{certificate.dateIssued}</dd>
                          </div>
                        )}
                        {certificate.eventDate && (
                          <div>
                            <dt>Event date</dt>
                            <dd>{certificate.eventDate}</dd>
                          </div>
                        )}
                        {certificate.expirationDate && (
                          <div>
                            <dt>Expiration date</dt>
                            <dd>{certificate.expirationDate}</dd>
                          </div>
                        )}
                        {certificate.credentialId && (
                          <div>
                            <dt>Credential ID</dt>
                            <dd>{certificate.credentialId}</dd>
                          </div>
                        )}
                      </dl>
                      {certificate.certificateImage && (
                        <a
                          href={certificate.certificateImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${certificate.title} certificate image`}
                        >
                          <img
                            className="certificate-image"
                            src={certificate.certificateImage}
                            alt={`${certificate.title} certificate`}
                            loading="lazy"
                            width="1194"
                            height="834"
                          />
                        </a>
                      )}
                      <div className="card-actions">
                        {certificate.document && (
                          <a
                            className="text-link"
                            href={certificate.document}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View certificate document <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {certificate.verificationUrl && (
                          <a
                            className="text-link"
                            href={certificate.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Verify credential <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {!certificate.document && !certificate.certificateImage && (
                          <span className="pending-note">
                            Certificate file not supplied
                          </span>
                        )}
                        {!certificate.verificationUrl && (
                          <span className="pending-note">
                            Credential verification link not supplied
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="empty-state">
                Professional certifications and additional credentials will be
                added as verified records become available.
              </p>
            )}
          </div>
        </section>

        <section className="content-section section-anchor" id="experience">
          <div className="page-container">
            <SectionHeading
              eyebrow="07 — PROFESSIONAL JOURNEY"
              title="Experience"
              description="Roles will be added when their organization, position, dates, and supporting details are confirmed."
            />
            {experience.length === 0 ? (
              <p className="empty-state">
                No additional employment or volunteering history has been
                supplied for this section. The verified Young Africans Network
                appointment is listed under Leadership & Research.
              </p>
            ) : (
              <div className="experience-list">
                {experience.map((item) => (
                  <article className="experience-card" key={item.position}>
                    <h3>{item.position}</h3>
                    <p>{item.organization}</p>
                    <p>
                      {item.type}
                      {item.startDate && ` · ${item.startDate}`}
                      {item.endDate && ` – ${item.endDate}`}
                    </p>
                    {item.description && <p>{item.description}</p>}
                    {item.responsibilities?.length > 0 && (
                      <ul>
                        {item.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    )}
                    {item.achievements?.length > 0 && (
                      <ul>
                        {item.achievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                    {item.evidence && (
                      <a
                        className="text-link"
                        href={item.evidence}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Supporting evidence <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <Contact />
      </main>

      <footer className="site-footer">
        <div className="page-container footer-inner">
          <a className="wordmark" href="#home">
            <span>REMMY</span>
            <small>NYAMWAYA</small>
          </a>
          <p>Nyamwaya Okowa Remmy · Data · Software · Technology</p>
          <a className="back-to-top" href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
