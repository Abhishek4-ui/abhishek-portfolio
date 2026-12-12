import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Download, ExternalLink, FileText, GraduationCap, Award } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function ResumeSection() {
  return (
    <section id="resume" className="section container">
      <motion.div
        className="resume-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="resume-left">
          <span className="section-kicker">07 / Curriculum Vitae</span>
          <h2 className="section-title">
            Download Updated <span className="gradient-text">Resume</span>
          </h2>
          <p className="resume-copy">
            ATS-friendly single-page resume highlighting B.Tech CSE (AI &amp; ML) academics (CGPA 7.54), full-stack &amp; AI/ML projects (KishanMitra, HealthMate AI), technical stack, and IIT Kharagpur NPTEL certifications.
          </p>

          <div className="resume-highlights">
            <div>
              <GraduationCap size={16} />
              <span>GEC Khagaria • B.Tech CSE (AI &amp; ML) • CGPA 7.54</span>
            </div>
            <div>
              <CheckCircle2 size={16} />
              <span>Verified Projects: KishanMitra &amp; HealthMate AI</span>
            </div>
            <div>
              <Award size={16} />
              <span>NPTEL IIT Kharagpur Certified (IoT &amp; OS)</span>
            </div>
          </div>

          <div className="resume-actions">
            <a
              href={profile.resumePath}
              download={profile.resumeDownloadName}
              className="btn-primary glow-btn"
            >
              <Download size={17} />
              <span>Download Resume (PDF)</span>
            </a>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <ExternalLink size={16} />
              <span>Preview in New Tab</span>
            </a>
          </div>
        </div>

        <div className="resume-right" aria-hidden="true">
          <div className="resume-doc-mock">
            <div className="doc-mock-header">
              <FileText size={22} />
              <div>
                <strong>{profile.resumeDownloadName}</strong>
                <span>Updated ATS Resume • PDF</span>
              </div>
            </div>
            <div className="doc-mock-body">
              <div className="doc-line doc-title" />
              <div className="doc-line doc-sub" />
              <div className="doc-divider" />
              <div className="doc-chip-row">
                <span>CGPA 7.54</span>
                <span>Full Stack</span>
                <span>AI / ML</span>
              </div>
              <div className="doc-line" />
              <div className="doc-line short" />
              <div className="doc-line" />
              <div className="doc-line medium" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
