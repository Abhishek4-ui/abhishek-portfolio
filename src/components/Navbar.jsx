import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolioData";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" }
];

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  mobileOpen,
  setMobileOpen,
  onNavigate
}) {
  return (
    <header className="site-header">
      <nav className="container nav-bar" aria-label="Primary Navigation">
        <button
          type="button"
          className="brand-logo"
          onClick={() => onNavigate("home")}
          aria-label="Scroll to top"
        >
          <span className="brand-badge">{profile.initials}</span>
          <span className="brand-text">
            {profile.shortName}
            <em>.dev</em>
          </span>
        </button>

        <div className="nav-desktop">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${isActive ? "is-active" : ""}`}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-bar"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-circle"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            className="btn-nav-resume"
            href={profile.resumePath}
            download={profile.resumeDownloadName}
          >
            <Download size={15} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="btn-nav-cta"
            onClick={() => onNavigate("contact")}
          >
            <span>Hire / Connect</span>
            <ArrowUpRight size={15} />
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="mobile-drawer-links">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={activeSection === item.id ? "is-active" : ""}
                  onClick={() => onNavigate(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mobile-drawer-footer">
              <button type="button" className="btn-ghost" onClick={onToggleTheme}>
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                <span>{theme === "dark" ? "Light Theme" : "Dark Theme"}</span>
              </button>
              <a
                className="btn-primary"
                href={profile.resumePath}
                download={profile.resumeDownloadName}
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
