import React, { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Code2,
  ExternalLink,
  GitFork,
  Github,
  Layers,
  Star,
  X
} from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const langEntries = Object.entries(project.languages || {});
  const totalBytes = langEntries.reduce((sum, [, b]) => sum + b, 0) || 1;

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        className="project-modal"
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <div className="modal-pills">
              <span className="modal-cat-pill">{project.category}</span>
              {project.status && (
                <span className={`status-pill status-${project.status.toLowerCase()}`}>
                  {project.status}
                </span>
              )}
              <span className="modal-repo-pill">{project.repoName}</span>
            </div>
            <h3 id="project-modal-title">{project.title}</h3>
            <p className="modal-tagline">{project.tagline}</p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {project.image && (
            <div className="modal-preview-wrap">
              <img src={project.image} alt={`${project.title} interface`} />
            </div>
          )}

          <div className="modal-section">
            <h4>Overview</h4>
            <p>{project.description}</p>
          </div>

          {project.features?.length > 0 && (
            <div className="modal-section">
              <h4>Key Engineering Features</h4>
              <ul className="modal-feature-list">
                {project.features.map((feat) => (
                  <li key={feat}>
                    <CheckCircle2 size={16} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal-section">
            <h4>Technologies Used</h4>
            <div className="tech-chips">
              {project.tech.map((t) => (
                <span key={t} className="tech-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {langEntries.length > 0 && (
            <div className="modal-section">
              <h4>Repository Language Composition</h4>
              <div className="modal-lang-list">
                {langEntries.slice(0, 5).map(([lang, bytes]) => {
                  const pct = Math.max(1, Math.round((bytes / totalBytes) * 1000) / 10);
                  return (
                    <div key={lang} className="modal-lang-item">
                      <span>{lang}</span>
                      <strong>{pct}%</strong>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="modal-meta-strip">
            <div>
              <Code2 size={15} />
              <span>Primary: {project.language || "JavaScript"}</span>
            </div>
            <div>
              <Star size={15} />
              <span>{project.stars} Stars</span>
            </div>
            <div>
              <GitFork size={15} />
              <span>{project.forks} Forks</span>
            </div>
            {project.updatedAt && (
              <div>
                <Calendar size={15} />
                <span>
                  Updated{" "}
                  {new Date(project.updatedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                  })}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-categories-note">
            <Layers size={15} />
            <span>{project.categories?.join(" • ")}</span>
          </div>
          <div className="modal-footer-btns">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <Github size={16} />
                <span>View on GitHub</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <ExternalLink size={16} />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
