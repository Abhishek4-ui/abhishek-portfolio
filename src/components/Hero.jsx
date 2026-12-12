import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal
} from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Hero({ onNavigate, repoCount, liveCount }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = profile.roles[roleIndex];
    let timeout;

    if (!isDeleting && typedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 65);
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 38);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero-section container">
      <div className="hero-grid">
        <div className="hero-left">
          <motion.div
            className="hero-pill"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="status-dot" />
            <span>{profile.availability}</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.div
            className="hero-typewriter"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            aria-live="polite"
          >
            <Terminal size={18} className="type-icon" />
            <span className="type-prefix">Role:</span>
            <strong className="type-value">{typedText}</strong>
            <span className="type-cursor" aria-hidden="true" />
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            {profile.summary} Currently pursuing{" "}
            <strong>B.Tech CSE (AI &amp; ML)</strong> at Government Engineering
            College, Khagaria (Batch 2027, CGPA <strong>7.54</strong>).
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
          >
            <button
              type="button"
              className="btn-primary glow-btn"
              onClick={() => onNavigate("projects")}
            >
              <span>Explore Projects</span>
              <ArrowUpRight size={17} />
            </button>

            <a
              className="btn-secondary"
              href={profile.resumePath}
              download={profile.resumeDownloadName}
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="btn-ghost"
              onClick={() => onNavigate("contact")}
            >
              <Mail size={16} />
              <span>Contact Me</span>
            </button>
          </motion.div>

          <motion.div
            className="hero-meta-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.4 }}
          >
            <div className="hero-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Send Email">
                <Mail size={18} />
              </a>
            </div>
            <span className="hero-divider" />
            <div className="hero-location">
              <MapPin size={14} />
              <span>{profile.location}</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >
          <div className="hero-visual-stage">
            <div className="orbit-ring orbit-outer" />
            <div className="orbit-ring orbit-inner" />

            <div className="profile-avatar-shell">
              <img
                src="/assets/profile.webp"
                alt="Abhishek Kumar — Full Stack Developer and AI/ML Engineer"
                className="profile-avatar-img"
                width="360"
                height="440"
              />
              <div className="profile-avatar-rim" />
            </div>

            <motion.div
              className="floating-chip chip-tl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Code2 size={18} />
              <div>
                <strong>Full Stack</strong>
                <span>React • Node • FastAPI</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-chip chip-br"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <BrainCircuit size={18} />
              <div>
                <strong>AI &amp; ML Systems</strong>
                <span>Python • CV • NLP</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-chip chip-tr"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut" }}
            >
              <Database size={16} />
              <span>MongoDB • Redis • Docker</span>
            </motion.div>

            <motion.div
              className="floating-chip chip-bl"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Cpu size={16} />
              <span>
                {repoCount} Repos • {liveCount} Live
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        className="scroll-cue"
        onClick={() => onNavigate("about")}
        aria-label="Scroll to About section"
      >
        <span>Scroll to explore</span>
        <ChevronDown size={16} />
      </button>
    </section>
  );
}
