"use client";

import { useState } from "react";
import { ExternalLink, TrendingUp, ChevronDown, ChevronUp } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import { projects, type Project } from "@/data/resume";

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className="glass-card rounded-3xl overflow-hidden transition-all duration-300"
      id={`project-${project.id}`}
      aria-label={`Project: ${project.title}`}
    >
      {/* Header */}
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                {project.company}
              </span>
              <span style={{ color: "var(--border)" }}>·</span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {project.period}
              </span>
            </div>
            <h3
              className="text-xl sm:text-2xl font-bold leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {project.title}
            </h3>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2 shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                className="p-2 rounded-xl border transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                <ExternalLink size={16} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="p-2 rounded-xl border transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Problem */}
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: "var(--text-muted)" }}>
            The Problem
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {project.problem}
          </p>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="accent">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs font-semibold transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--text-muted)" }}
          aria-expanded={expanded}
          aria-controls={`project-detail-${project.id}`}
        >
          {expanded ? (
            <>
              <ChevronUp size={14} /> Hide case study
            </>
          ) : (
            <>
              <ChevronDown size={14} /> Read case study
            </>
          )}
        </button>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div
          id={`project-detail-${project.id}`}
          className="border-t px-6 sm:px-8 py-6 space-y-5"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}
        >
          {/* Solution */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>
              Solution
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {project.solution}
            </p>
          </div>

          {/* Impact */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} style={{ color: "var(--accent)" }} />
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
                Impact & Results
              </p>
            </div>
            <ul className="space-y-2">
              {project.impact.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "var(--accent)" }} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const visible = showAll ? projects : featured;

  return (
    <section
      id="projects"
      className="section-base"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Projects"
          title="Case Studies & Highlights"
          subtitle="Real problems, real solutions, measurable impact. Here's a selection of work that I'm proud of."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {!showAll && rest.length > 0 && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
              style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
              id="show-more-projects"
            >
              Show {rest.length} more projects
              <ChevronDown size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
