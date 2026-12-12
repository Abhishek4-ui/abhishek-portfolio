import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Clock,
  Code2,
  GitBranch,
  GitFork,
  Github,
  Globe,
  RefreshCw,
  Star
} from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const LANG_COLORS = {
  Python: "#3b82f6",
  JavaScript: "#06b6d4",
  HTML: "#8b5cf6",
  CSS: "#a855f7",
  Shell: "#10b981",
  Dockerfile: "#0ea5e9",
  Makefile: "#64748b"
};

function formatEventLabel(type) {
  switch (type) {
    case "PushEvent":
      return "Pushed commits to";
    case "CreateEvent":
      return "Created repository/branch in";
    case "PullRequestEvent":
      return "Updated pull request in";
    case "WatchEvent":
      return "Starred";
    default:
      return "Updated";
  }
}

export default function GitHubSection({
  ghProfile,
  projects,
  languages,
  events,
  syncStatus
}) {
  const totalStars = projects.reduce((sum, p) => sum + (p.stars || 0), 0);
  const totalForks = projects.reduce((sum, p) => sum + (p.forks || 0), 0);
  const liveDeployments = projects.filter((p) => Boolean(p.live)).length;
  const joinedYear = ghProfile?.created_at
    ? new Date(ghProfile.created_at).getFullYear()
    : 2025;

  const recentRepos = [...projects]
    .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
    .slice(0, 5);

  const syncLabel =
    syncStatus === "live" || syncStatus === "live-cached"
      ? "Synced with GitHub API"
      : "Verified GitHub Snapshot";

  return (
    <section id="github" className="section container">
      <div className="section-head">
        <div>
          <span className="section-kicker">04 / GitHub Integration</span>
          <h2 className="section-title">
            GitHub <span className="gradient-text">Statistics &amp; Activity</span>
          </h2>
        </div>
        <div className="github-sync-badge">
          <RefreshCw size={13} />
          <span>{syncLabel}</span>
        </div>
      </div>

      <motion.div
        className="github-profile-banner"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="gh-profile-left">
          <img
            src={ghProfile.avatar_url}
            alt={`${ghProfile.login} GitHub avatar`}
            className="gh-avatar"
            width="68"
            height="68"
            loading="lazy"
          />
          <div>
            <div className="gh-handle-row">
              <h3>{ghProfile.name || "Abhishek Kumar"}</h3>
              <span>@{ghProfile.login}</span>
            </div>
            <p>{ghProfile.bio}</p>
            <small>Active on GitHub since {joinedYear} • Public repositories verified</small>
          </div>
        </div>

        <a
          href={ghProfile.html_url}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
        >
          <Github size={17} />
          <span>Open GitHub Profile</span>
          <ArrowUpRight size={16} />
        </a>
      </motion.div>

      <div className="gh-stats-grid">
        <div className="gh-stat-card">
          <GitBranch size={20} />
          <strong>
            <AnimatedCounter value={ghProfile.public_repos || projects.length} />
          </strong>
          <span>Public Repositories</span>
        </div>
        <div className="gh-stat-card">
          <Globe size={20} />
          <strong>
            <AnimatedCounter value={liveDeployments} />
          </strong>
          <span>Verified Live Deployments</span>
        </div>
        <div className="gh-stat-card">
          <Code2 size={20} />
          <strong>
            <AnimatedCounter value={languages.length} />
          </strong>
          <span>Languages Used</span>
        </div>
        <div className="gh-stat-card">
          <Star size={20} />
          <strong>
            <AnimatedCounter value={totalStars} />
          </strong>
          <span>Stars • {totalForks} Forks</span>
        </div>
      </div>

      <div className="gh-two-col">
        <motion.div
          className="gh-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="gh-panel-head">
            <Code2 size={18} />
            <h3>Most-Used Programming Languages</h3>
          </div>
          <p className="gh-panel-note">
            Aggregated from verified byte counts across public repositories owned by @{ghProfile.login}.
          </p>

          <div className="lang-stacked-bar" aria-hidden="true">
            {languages.map((lang) => (
              <span
                key={lang.name}
                style={{
                  width: `${lang.percentage}%`,
                  background: LANG_COLORS[lang.name] || "#3b82f6"
                }}
                title={`${lang.name}: ${lang.percentage}%`}
              />
            ))}
          </div>

          <div className="lang-breakdown-list">
            {languages.map((lang) => (
              <div key={lang.name} className="lang-row">
                <div className="lang-name">
                  <i
                    style={{
                      background: LANG_COLORS[lang.name] || "#3b82f6"
                    }}
                  />
                  <span>{lang.name}</span>
                </div>
                <div className="lang-bar-track">
                  <motion.div
                    className="lang-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(100, lang.percentage)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    style={{
                      background: LANG_COLORS[lang.name] || "#3b82f6"
                    }}
                  />
                </div>
                <strong>{lang.percentage}%</strong>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="gh-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <div className="gh-panel-head">
            <Activity size={18} />
            <h3>Recent GitHub Activity</h3>
          </div>
          <p className="gh-panel-note">
            {events.length > 0
              ? "Live public GitHub events fetched from the GitHub Events API."
              : "Most recently updated public repositories from @Abhishek4-ui."}
          </p>

          <div className="activity-feed">
            {events.length > 0
              ? events.map((ev) => (
                  <div key={ev.id} className="activity-item">
                    <span className="activity-dot" />
                    <div className="activity-body">
                      <p>
                        {formatEventLabel(ev.type)}{" "}
                        <strong>{ev.repo}</strong>
                      </p>
                      <small>
                        <Clock size={12} />{" "}
                        {new Date(ev.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric"
                        })}
                      </small>
                    </div>
                  </div>
                ))
              : recentRepos.map((repo) => (
                  <a
                    key={repo.repoName}
                    href={repo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="activity-item activity-link"
                  >
                    <span className="activity-dot" />
                    <div className="activity-body">
                      <p>
                        Updated <strong>{repo.repoName}</strong> — {repo.tagline}
                      </p>
                      <small>
                        <Clock size={12} />{" "}
                        {new Date(repo.updatedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric"
                        })}{" "}
                        • {repo.language}
                      </small>
                    </div>
                    <GitFork size={14} className="activity-arrow" />
                  </a>
                ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
