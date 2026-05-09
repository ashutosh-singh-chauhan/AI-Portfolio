"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects, type Project } from "@/data/projects";

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,8,0.85)", backdropFilter: "blur(12px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-2xl w-full rounded-2xl border border-white/10 overflow-hidden"
          style={{ background: "rgba(5,5,20,0.95)", backdropFilter: "blur(30px)" }}
        >
          {/* Gradient top */}
          <div
            className="h-2 w-full"
            style={{ background: `linear-gradient(90deg, ${project.accentColor}, #a855f7)` }}
          />

          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded border mb-2 inline-block"
                  style={{
                    borderColor: `${project.accentColor}40`,
                    color: project.accentColor,
                    background: `${project.accentColor}10`,
                  }}
                >
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-gray-300 leading-relaxed mb-6">
              {project.longDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-lg font-mono text-gray-300 border border-white/10"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              <a
                href={project.demo}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all"
                style={{
                  background: `linear-gradient(135deg, ${project.accentColor}cc, #a855f7cc)`,
                }}
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
              <a
                href={project.github}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-300 border border-white/10 hover:border-white/30 transition-all"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <FaGithub size={14} />
                Source Code
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({
  project,
  onClick,
  large = false,
}: {
  project: Project;
  onClick: () => void;
  large?: boolean;
}) {
  return (
    <GlowCard
      className={`group cursor-pointer overflow-hidden ${large ? "h-full" : ""}`}
      glowColor={project.accentColor}
      tilt
    >
      <div className="relative h-full flex flex-col" onClick={onClick}>
        {/* Gradient header */}
        <div
          className={`relative overflow-hidden ${large ? "h-52" : "h-36"}`}
          style={{
            background: `linear-gradient(135deg, ${project.bgColor}, rgba(0,0,8,0.8))`,
          }}
        >
          <div
            className={`absolute inset-0 opacity-40 bg-gradient-to-br ${project.gradient}`}
          />

          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          {/* Year badge */}
          <div className="absolute top-3 right-3">
            <span className="text-xs font-mono text-white/50 bg-black/30 px-2 py-0.5 rounded">
              {project.year}
            </span>
          </div>

          {/* Category */}
          <div className="absolute bottom-3 left-3">
            <span
              className="text-xs px-2 py-0.5 rounded-full border font-mono"
              style={{
                borderColor: `${project.accentColor}50`,
                color: project.accentColor,
                background: `${project.accentColor}15`,
              }}
            >
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-white font-semibold text-base group-hover:text-cyan-300 transition-colors">
              {project.title}
            </h3>
            <motion.div
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              whileHover={{ rotate: 45 }}
            >
              <ArrowUpRight size={16} className="text-cyan-400" />
            </motion.div>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed flex-1">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded font-mono text-gray-500"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="text-xs text-gray-600 px-1">
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          {/* Action links */}
          <div className="flex gap-2 mt-4" onClick={(e) => e.stopPropagation()}>
            <a
              href={project.demo}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg text-white border border-white/10 hover:border-white/30 transition-all"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <ExternalLink size={12} />
              Demo
            </a>
            <a
              href={project.github}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg text-gray-400 border border-white/10 hover:border-white/30 transition-all"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <FaGithub size={12} />
              Code
            </a>
          </div>
        </div>
      </div>
    </GlowCard>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-32 px-4 overflow-hidden">
      <div
        className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full opacity-8 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #a855f7, transparent)" }}
      />

      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Projects"
          title="Things I've Built"
          subtitle="A selection of production-grade applications spanning AI, ed-tech, social platforms, and enterprise tools."
        />

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Featured large card */}
          <motion.div
            className="lg:col-span-2 lg:row-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ProjectCard
              project={featured[0]}
              onClick={() => setSelectedProject(featured[0])}
              large
            />
          </motion.div>

          {/* Second featured */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ProjectCard
              project={featured[1]}
              onClick={() => setSelectedProject(featured[1])}
            />
          </motion.div>

          {/* Third featured */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ProjectCard
              project={featured[2]}
              onClick={() => setSelectedProject(featured[2])}
            />
          </motion.div>

          {/* Rest of projects */}
          {rest.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i + 3) * 0.08 }}
            >
              <ProjectCard
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
