"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { personalInfo } from "@/data/portfolio";

function SkillBar({
  name,
  level,
  color,
  index,
}: {
  name: string;
  level: number;
  color: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="space-y-1.5"
    >
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-300">{name}</span>
        <span className="text-gray-600 font-mono text-xs">{level}%</span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.06)" }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: index * 0.05 + 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </motion.div>
  );
}

function CategoryPill({
  name,
  isActive,
  onClick,
  color,
}: {
  name: string;
  isActive: boolean;
  onClick: () => void;
  color: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300"
      style={{
        background: isActive ? `${color}18` : "rgba(255,255,255,0.04)",
        border: `1px solid ${isActive ? `${color}50` : "rgba(255,255,255,0.08)"}`,
        color: isActive ? color : "#888",
        boxShadow: isActive ? `0 0 20px ${color}20` : "none",
      }}
    >
      {name}
    </motion.button>
  );
}

function TechGrid() {
  const techIcons = [
    { name: "React", color: "#61dafb", symbol: "⚛" },
    { name: "Next.js", color: "#ffffff", symbol: "▲" },
    { name: "TypeScript", color: "#3178c6", symbol: "TS" },
    { name: "Node.js", color: "#339933", symbol: "⬡" },
    { name: "OpenAI", color: "#10a37f", symbol: "◎" },
    { name: "MongoDB", color: "#47a248", symbol: "◈" },
    { name: "AWS", color: "#ff9900", symbol: "☁" },
    { name: "NestJS", color: "#e0234e", symbol: "◉" },
    { name: "Firebase", color: "#ffca28", symbol: "◆" },
    { name: "Tailwind", color: "#06b6d4", symbol: "◈" },
    { name: "Redis", color: "#dc382d", symbol: "⬢" },
    { name: "D3.js", color: "#f9a03c", symbol: "◎" },
  ];

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
      {techIcons.map((tech, i) => (
        <motion.div
          key={tech.name}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.04 }}
          whileHover={{ scale: 1.08, y: -3 }}
          className="flex flex-col items-center gap-2 p-3 rounded-xl border border-white/8 cursor-default"
          style={{
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span
            className="text-2xl font-bold"
            style={{ color: tech.color }}
          >
            {tech.symbol}
          </span>
          <span className="text-gray-400 text-xs text-center leading-tight">
            {tech.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("Frontend");

  const currentCategory = personalInfo.skillCategories.find(
    (c) => c.name === activeCategory
  );
  const currentSkills = personalInfo.skills.filter(
    (s) => s.category === activeCategory
  );

  return (
    <section id="skills" className="relative py-32 px-4 overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute top-1/3 right-0 w-96 h-96 rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #00f5ff, transparent)" }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-widest uppercase"
            style={{ background: "rgba(0,245,255,0.06)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Skills &amp; Stack
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold"
          >
            <span className="text-white">Technologies I </span>
            <span
              style={{
                background: "linear-gradient(135deg, #00f5ff, #a855f7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Master
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto"
          >
            A curated arsenal of modern tools and frameworks I use to build
            production-grade AI-powered applications.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Category skill bars */}
          <div className="space-y-8">
            {/* Category pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-2"
            >
              {personalInfo.skillCategories.map((cat) => (
                <CategoryPill
                  key={cat.name}
                  name={cat.name}
                  isActive={activeCategory === cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  color={cat.color}
                />
              ))}
            </motion.div>

            {/* Skill bars */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {currentSkills.length > 0 ? (
                  currentSkills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={skill.color}
                      index={i}
                    />
                  ))
                ) : (
                  /* If no matching skills in the compact list, show category skills */
                  currentCategory?.skills.map((skillName, i) => (
                    <SkillBar
                      key={skillName}
                      name={skillName}
                      level={85 - i * 5}
                      color={currentCategory.color}
                      index={i}
                    />
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Tech grid + category details */}
          <div className="space-y-6">
            <TechGrid />

            {/* Category card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <GlowCard
                  className="p-5"
                  glowColor={currentCategory?.color ?? "#00f5ff"}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="text-2xl"
                      style={{ color: currentCategory?.color }}
                    >
                      {currentCategory?.icon}
                    </span>
                    <span className="text-white font-semibold">
                      {currentCategory?.name}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentCategory?.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.03 }}
                        className="text-xs px-2.5 py-1 rounded-lg border font-mono"
                        style={{
                          borderColor: `${currentCategory.color}30`,
                          color: currentCategory.color,
                          background: `${currentCategory.color}10`,
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </GlowCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
