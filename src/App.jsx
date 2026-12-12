import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowUp,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  Filter,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Trophy,
  X
} from "lucide-react";

import {
  achievements,
  certificates,
  education,
  experience,
  profile
} from "./data/portfolioData";
import { useGitHubData } from "./hooks/useGitHubData";

import AnimatedCounter from "./components/AnimatedCounter";
import GitHubSection from "./components/GitHubSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ParticleBackground from "./components/ParticleBackground";
import ProjectCard from "./components/ProjectCard";
import ProjectModal from "./components/ProjectModal";
import ResumeSection from "./components/ResumeSection";
import SkillsSection from "./components/SkillsSection";

const PROJECT_CATEGORIES = [
  "All",
  "Full Stack Development",
  "Artificial Intelligence",
  "Machine Learning",
  "Web Development",
  "Education Technology",
  "Agriculture Technology",
  "Healthcare Technology",
  "Data Science"
];

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "github",
  "education",
  "certifications",
  "resume",
  "contact"
];

export default function App() {
  const {
    profile: ghProfile,
    projects,
    languages,
    events,
    syncStatus
  } = useGitHubData(profile.githubUsername);

  const [theme, setTheme] = useState("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [loading, setLoading] = useState(true);

  // Project filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTech, setSelectedTech] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  // Modals
  const [activeProject, setActiveProject] = useState(null);
  const [activeCert, setActiveCert] = useState(null);

  // Contact form
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 620);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      setScrollProgress(pct);
      setShowBackTop(window.scrollY > 420);

      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigateTo = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const allTechOptions = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.tech?.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [projects]);

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = projects.filter((p) => {
      if (selectedCategory !== "All") {
        const cats = p.categories || [p.category];
        if (!cats.includes(selectedCategory)) return false;
      }
      if (selectedTech !== "All") {
        if (!p.tech?.includes(selectedTech)) return false;
      }
      if (selectedStatus !== "All") {
        if ((p.status || "").toLowerCase() !== selectedStatus.toLowerCase()) {
          return false;
        }
      }
      if (q) {
        const haystack = [
          p.title,
          p.repoName,
          p.tagline,
          p.description,
          p.category,
          ...(p.tech || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "featured") {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
      }
      if (sortBy === "updated") {
        return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
      }
      if (sortBy === "stars") {
        return (b.stars || 0) - (a.stars || 0);
      }
      return a.title.localeCompare(b.title);
    });
  }, [projects, searchQuery, selectedCategory, selectedTech, selectedStatus, sortBy]);

  const liveCount = useMemo(
    () => projects.filter((p) => Boolean(p.live)).length,
    [projects]
  );

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedTech("All");
    setSelectedStatus("All");
    setSortBy("featured");
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setContactSent(true);
    form.reset();
    setTimeout(() => setContactSent(false), 3500);
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedTech !== "All" ||
    selectedStatus !== "All";

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div
            className="page-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            aria-label="Loading portfolio"
          >
            <div className="loader-emblem">{profile.initials}</div>
            <div className="loader-bar">
              <span />
            </div>
            <p>Initializing portfolio...</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="app-shell">
        <ParticleBackground theme={theme} />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          onNavigate={navigateTo}
        />

        <main>
          <Hero
            onNavigate={navigateTo}
            repoCount={ghProfile.public_repos || projects.length}
            liveCount={liveCount}
          />

          {/* Verified Quick Stats Strip */}
          <section className="container stats-strip" aria-label="Verified Key Metrics">
            <div className="stat-item">
              <strong>
                <AnimatedCounter value={ghProfile.public_repos || projects.length} />
              </strong>
              <span>Public GitHub Repositories</span>
            </div>
            <div className="stat-item">
              <strong>
                <AnimatedCounter value={liveCount} />
              </strong>
              <span>Live Production Apps</span>
            </div>
            <div className="stat-item">
              <strong>
                <AnimatedCounter value={7.54} decimals={2} />
              </strong>
              <span>B.Tech CSE (AI &amp; ML) CGPA</span>
            </div>
            <div className="stat-item">
              <strong>
                <AnimatedCounter value={certificates.length} />
              </strong>
              <span>NPTEL IIT Kharagpur Certs</span>
            </div>
          </section>

          {/* 01 — About Me */}
          <section id="about" className="section container">
            <div className="section-head">
              <div>
                <span className="section-kicker">01 / About Me</span>
                <h2 className="section-title">
                  Engineering <span className="gradient-text">Real-World Systems</span>
                </h2>
              </div>
            </div>

            <div className="about-grid">
              <motion.div
                className="about-prose"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
              >
                {profile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? "about-lead" : ""}>
                    {paragraph}
                  </p>
                ))}
              </motion.div>

              <motion.div
                className="about-highlights-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 }}
              >
                <h3>Developer Snapshot</h3>
                <dl className="snapshot-list">
                  <div>
                    <dt>Degree</dt>
                    <dd>B.Tech CSE (AI &amp; ML), 2023–2027</dd>
                  </div>
                  <div>
                    <dt>Institution</dt>
                    <dd>Government Engineering College, Khagaria</dd>
                  </div>
                  <div>
                    <dt>CGPA</dt>
                    <dd>7.54 / 10</dd>
                  </div>
                  <div>
                    <dt>Focus Areas</dt>
                    <dd>Full Stack Web, Applied AI/ML, Computer Vision, MLOps</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{profile.location}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd className="text-accent">{profile.availability}</dd>
                  </div>
                </dl>
              </motion.div>
            </div>
          </section>

          {/* 02 — Technical Skills (All 6 Categories + Core CS) */}
          <SkillsSection />

          {/* 03 — Featured Projects & All GitHub Projects */}
          <section id="projects" className="section container">
            <div className="section-head">
              <div>
                <span className="section-kicker">03 / Project Showcase</span>
                <h2 className="section-title">
                  Featured &amp; <span className="gradient-text">All GitHub Projects</span>
                </h2>
              </div>
              <p className="section-subtitle">
                Every repository below is verified directly from{" "}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link"
                >
                  github.com/{profile.githubUsername}
                </a>
                . Click any project to inspect its architecture, features, and language breakdown.
              </p>
            </div>

            {/* Featured Flagship Row */}
            <div className="sub-section-label">
              <Sparkles size={16} />
              <span>Flagship Featured Systems ({featuredProjects.length})</span>
            </div>

            <div className="featured-strip">
              {featuredProjects.map((proj) => (
                <button
                  key={proj.repoName}
                  type="button"
                  className="featured-pill-card"
                  onClick={() => setActiveProject(proj)}
                >
                  <div>
                    <strong>{proj.title}</strong>
                    <span>{proj.tagline}</span>
                  </div>
                  <span className={`status-pill status-${proj.status.toLowerCase()}`}>
                    {proj.status}
                  </span>
                </button>
              ))}
            </div>

            {/* Interactive Filter & Search Controls */}
            <div className="projects-toolbar">
              <div className="search-input-wrap">
                <Search size={16} />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects by name, domain, or technology..."
                  aria-label="Search projects"
                />
              </div>

              <div className="toolbar-selects">
                <label className="select-wrap">
                  <span>Tech</span>
                  <select
                    value={selectedTech}
                    onChange={(e) => setSelectedTech(e.target.value)}
                    aria-label="Filter by technology"
                  >
                    {allTechOptions.map((tech) => (
                      <option key={tech} value={tech}>
                        {tech}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="select-wrap">
                  <span>Status</span>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    aria-label="Filter by project status"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Live">Live</option>
                    <option value="Completed">Completed</option>
                  </select>
                </label>

                <label className="select-wrap">
                  <span>Sort</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort projects"
                  >
                    <option value="featured">Featured First</option>
                    <option value="updated">Recently Updated</option>
                    <option value="name">Name (A–Z)</option>
                    <option value="stars">Most Stars</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="category-pills" role="tablist" aria-label="Filter by category">
              <span className="category-pills-icon">
                <Filter size={14} />
              </span>
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={selectedCategory === cat ? "is-active" : ""}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="results-meta-row">
              <span>
                Showing <strong>{filteredProjects.length}</strong> of{" "}
                <strong>{projects.length}</strong> public repositories
              </span>
              {hasActiveFilters && (
                <button type="button" className="btn-reset-filters" onClick={resetFilters}>
                  <RotateCcw size={13} />
                  <span>Reset filters</span>
                </button>
              )}
            </div>

            {filteredProjects.length > 0 ? (
              <div className="projects-grid">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.repoName}
                    project={project}
                    index={index}
                    onOpenDetails={setActiveProject}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state-box">
                <p>No projects match your current search or filter criteria.</p>
                <button type="button" className="btn-secondary" onClick={resetFilters}>
                  <RotateCcw size={15} />
                  <span>Show All Projects</span>
                </button>
              </div>
            )}
          </section>

          {/* 04 — GitHub Statistics & Activity */}
          <GitHubSection
            ghProfile={ghProfile}
            projects={projects}
            languages={languages}
            events={events}
            syncStatus={syncStatus}
          />

          {/* 05 — Education & Experience */}
          <section id="education" className="section container">
            <div className="section-head">
              <div>
                <span className="section-kicker">05 / Background</span>
                <h2 className="section-title">
                  Education &amp; <span className="gradient-text">Project Experience</span>
                </h2>
              </div>
            </div>

            <div className="edu-exp-grid">
              <div className="timeline-column">
                <div className="column-label">
                  <GraduationCap size={18} />
                  <h3>Education</h3>
                </div>
                {education.map((edu) => (
                  <motion.div
                    key={edu.degree}
                    className="timeline-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="timeline-top">
                      <span className="timeline-period">{edu.period}</span>
                      <span className="cgpa-badge">CGPA: {edu.cgpa}</span>
                    </div>
                    <h4>{edu.degree}</h4>
                    <p className="timeline-org">{edu.institution}</p>
                    <ul>
                      {edu.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              <div className="timeline-column">
                <div className="column-label">
                  <Briefcase size={18} />
                  <h3>Verified Project Experience</h3>
                </div>
                {experience.map((exp) => (
                  <motion.div
                    key={exp.role}
                    className="timeline-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="timeline-top">
                      <span className="timeline-period">{exp.period}</span>
                      <span className="type-badge">{exp.type}</span>
                    </div>
                    <h4>{exp.role}</h4>
                    <p className="timeline-org">{exp.organization}</p>
                    <ul>
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 06 — Certifications & Achievements */}
          <section id="certifications" className="section container">
            <div className="section-head">
              <div>
                <span className="section-kicker">06 / Credentials</span>
                <h2 className="section-title">
                  Certifications &amp; <span className="gradient-text">Achievements</span>
                </h2>
              </div>
            </div>

            <div className="certs-grid">
              {certificates.map((cert, idx) => (
                <motion.button
                  key={cert.title}
                  type="button"
                  className="cert-card"
                  onClick={() => setActiveCert(cert)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="cert-thumb">
                    <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" />
                    <span className="cert-view-pill">
                      Inspect Certificate <ExternalLink size={13} />
                    </span>
                  </div>
                  <div className="cert-body">
                    <div className="cert-issuer">
                      <Award size={16} />
                      <span>{cert.issuer}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    <p>
                      {cert.period} • <strong>Score: {cert.score}</strong>
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="achievements-grid">
              {achievements.map((item, idx) => (
                <motion.div
                  key={item.label}
                  className="achievement-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: idx * 0.06 }}
                >
                  <div className="achievement-top">
                    <Trophy size={18} />
                    <strong>{item.metric}</strong>
                  </div>
                  <h4>{item.label}</h4>
                  <p>{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 07 — Resume Download */}
          <ResumeSection />

          {/* 08 — Contact */}
          <section id="contact" className="section container contact-section">
            <div className="section-head">
              <div>
                <span className="section-kicker">08 / Contact</span>
                <h2 className="section-title">
                  Let&apos;s Build <span className="gradient-text">Something Impactful</span>
                </h2>
              </div>
              <p className="section-subtitle">
                Looking for a Software Development or AI/ML Engineering intern? Reach out directly via email, LinkedIn, or the form below.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info-list">
                <a href={`mailto:${profile.email}`} className="contact-card">
                  <div className="contact-icon">
                    <Mail size={19} />
                  </div>
                  <div>
                    <small>Email</small>
                    <strong>{profile.email}</strong>
                  </div>
                </a>

                <a href={`tel:${profile.phoneRaw}`} className="contact-card">
                  <div className="contact-icon">
                    <Phone size={19} />
                  </div>
                  <div>
                    <small>Phone</small>
                    <strong>{profile.phone}</strong>
                  </div>
                </a>

                <div className="contact-card">
                  <div className="contact-icon">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <small>Location</small>
                    <strong>{profile.location}</strong>
                  </div>
                </div>

                <div className="contact-social-row">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-row">
                  <label>
                    <span>Your Name</span>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Recruiter or collaborator name"
                    />
                  </label>
                  <label>
                    <span>Email Address</span>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label>
                  <span>Message</span>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Share details about an internship opportunity, role, or technical collaboration..."
                  />
                </label>

                <button type="submit" className="btn-primary glow-btn submit-btn">
                  {contactSent ? (
                    <>
                      <CheckCircle2 size={17} />
                      <span>Opening your mail client...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-gradient-line" />
          <div className="container footer-inner">
            <div className="footer-brand">
              <button
                type="button"
                className="brand-logo"
                onClick={() => navigateTo("home")}
              >
                <span className="brand-badge">{profile.initials}</span>
                <span className="brand-text">
                  {profile.shortName}
                  <em>.dev</em>
                </span>
              </button>
              <p>
                Full Stack Developer &amp; AI/ML Engineer • B.Tech CSE (AI &amp; ML), GEC Khagaria
              </p>
            </div>

            <div className="footer-nav">
              <button type="button" onClick={() => navigateTo("about")}>About</button>
              <button type="button" onClick={() => navigateTo("skills")}>Skills</button>
              <button type="button" onClick={() => navigateTo("projects")}>Projects</button>
              <button type="button" onClick={() => navigateTo("github")}>GitHub</button>
              <button type="button" onClick={() => navigateTo("resume")}>Resume</button>
              <button type="button" onClick={() => navigateTo("contact")}>Contact</button>
            </div>

            <div className="footer-socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={17} />
              </a>
            </div>
          </div>
          <div className="container footer-bottom">
            <span>© {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Framer Motion.</span>
            <span>CGPA 7.54 • Batch 2027</span>
          </div>
        </footer>

        <AnimatePresence>
          {showBackTop && (
            <motion.button
              type="button"
              className="back-to-top"
              onClick={() => navigateTo("home")}
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 12 }}
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {activeProject && (
            <ProjectModal
              project={activeProject}
              onClose={() => setActiveProject(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {activeCert && (
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              role="dialog"
              aria-modal="true"
              aria-label={activeCert.title}
            >
              <motion.div
                className="cert-modal"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="modal-close-btn cert-close"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
                <img src={activeCert.image} alt={activeCert.title} />
                <div className="cert-modal-bar">
                  <div>
                    <h3>{activeCert.title}</h3>
                    <p>
                      {activeCert.issuer} • {activeCert.period} • Score: {activeCert.score}
                    </p>
                  </div>
                  <a
                    href={activeCert.image}
                    download
                    className="btn-secondary"
                  >
                    <Download size={15} />
                    <span>Save Image</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
