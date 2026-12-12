import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench
} from "lucide-react";
import { skillCategories, coreConcepts } from "../data/portfolioData";

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  aiml: BrainCircuit,
  databases: Database,
  tools: Wrench
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section container">
      <div className="section-head">
        <div>
          <span className="section-kicker">02 / Technical Skills</span>
          <h2 className="section-title">
            Engineering <span className="gradient-text">Stack &amp; Capabilities</span>
          </h2>
        </div>
        <p className="section-subtitle">
          Verified languages, frameworks, ML libraries, databases, and deployment tools used across my production and academic projects.
        </p>
      </div>

      <div className="skills-filter-tabs" role="tablist" aria-label="Filter skill categories">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          className={selectedCategory === "all" ? "is-active" : ""}
          onClick={() => setSelectedCategory("all")}
        >
          All Categories ({skillCategories.length})
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.id}
            className={selectedCategory === cat.id ? "is-active" : ""}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.shortTitle}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {visibleCategories.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id] || Code2;
          return (
            <motion.div
              key={category.id}
              id={`skill-${category.id}`}
              className={`skill-card accent-${category.accent}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div className="skill-card-head">
                <div className="skill-icon-box">
                  <Icon size={20} />
                </div>
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </div>

              <div className="skill-items-list">
                {category.items.map((item) => (
                  <div key={item.name} className="skill-pill-row">
                    <strong>{item.name}</strong>
                    <span>{item.note}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="core-concepts-bar"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
      >
        <div className="core-concepts-label">
          <Cpu size={18} />
          <span>Core CS Fundamentals</span>
        </div>
        <div className="core-concepts-chips">
          {coreConcepts.map((concept) => (
            <span key={concept}>{concept}</span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
