import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Brain,
  ExternalLink,
  Film,
  Github,
  GraduationCap,
  HeartPulse,
  Layers,
  Sprout,
  Star,
  Video,
  Wrench
} from "lucide-react";

const THEME_ICONS = {
  agri: Sprout,
  health: HeartPulse,
  mlops: Activity,
  meeting: Video,
  edtech: GraduationCap,
  nlp: Bot,
  recsys: Film,
  web: Layers,
  utility: Wrench,
  portfolio: Brain
};

export default function ProjectCard({ project, index, onOpenDetails }) {
  const VisualIcon = THEME_ICONS[project.visualTheme] || Layers;
  const updatedLabel = project.updatedAt
    ? new Date(project.updatedAt).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric"
      })
    : "";

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -6 }}
      style={{ "--card-accent": project.accent || "#3b82f6" }}
    >
      <div
        className="project-media"
        onClick={() => onOpenDetails(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenDetails(project);
          }
        }}
        aria-label={`View details for ${project.title}`}
      >
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="project-img"
              loading="lazy"
            />
            <div className="project-img-scrim" />
          </>
        ) : (
          <div className="project-blueprint">
            <div className="blueprint-topbar">
              <span className="bp-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="bp-repo">{project.repoName}</span>
            </div>
            <div className="blueprint-body">
              <div className="blueprint-icon-ring">
                <VisualIcon size={28} />
              </div>
              <div className="blueprint-meta">
                <span className="bp-cat">{project.category}</span>
                <strong>{project.title}</strong>
                <small>{project.tagline}</small>
              </div>
            </div>
            <div className="blueprint-bars" aria-hidden="true">
              <span style={{ width: "78%" }} />
              <span style={{ width: "56%" }} />
              <span style={{ width: "68%" }} />
            </div>
          </div>
        )}

        <div className="project-badges-top">
          {project.status && (
            <span className={`status-pill status-${project.status.toLowerCase()}`}>
              {project.status === "Live" && <i className="pulse-dot" />}
              {project.status}
            </span>
          )}
          {project.featured && <span className="featured-pill">Featured</span>}
        </div>

        <span className="project-inspect-cta">
          Inspect Project <ArrowUpRight size={13} />
        </span>
      </div>

      <div className="project-content">
        <div className="project-eyebrow-row">
          <span className="project-category">{project.category}</span>
          <span className="project-updated">
            {project.stars > 0 && (
              <span className="repo-star-inline">
                <Star size={12} /> {project.stars}
              </span>
            )}
            {updatedLabel}
          </span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        {project.features?.length > 0 && (
          <ul className="project-highlights">
            {project.features.slice(0, 2).map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        )}

        <div className="tech-chips">
          {project.tech.slice(0, 5).map((item) => (
            <span key={item} className="tech-chip">
              {item}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="tech-chip tech-chip-more">
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        <div className="project-footer-actions">
          <button
            type="button"
            className="btn-card-details"
            onClick={() => onOpenDetails(project)}
          >
            <span>View Details</span>
            <ArrowUpRight size={14} />
          </button>

          <div className="project-ext-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn-card-link"
                aria-label={`${project.title} GitHub repository`}
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="btn-card-live"
                aria-label={`${project.title} Live Demo`}
              >
                <ExternalLink size={14} />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
