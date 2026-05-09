"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { personalInfo } from "@/data/portfolio";

function TimelineItem({
  exp,
  index,
}: {
  exp: (typeof personalInfo.experience)[0];
  index: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative flex items-start gap-8">
      {/* Timeline dot */}
      <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
          style={{
            borderColor: exp.color,
            boxShadow: `0 0 16px ${exp.color}60`,
          }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: exp.color }}
          />
        </motion.div>
      </div>

      {/* Left side */}
      <div className={`w-1/2 ${isLeft ? "pr-12 text-right" : "invisible"}`}>
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="text-sm text-gray-500 font-mono mb-1 flex items-center justify-end gap-1">
              <Calendar size={12} />
              {exp.period}
            </div>
            <div className="text-gray-600 text-xs flex items-center justify-end gap-1">
              <MapPin size={10} />
              {exp.location}
            </div>
          </motion.div>
        )}
      </div>

      {/* Right side */}
      <div className={`w-1/2 ${isLeft ? "invisible" : "pl-12"}`}>
        {!isLeft && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="text-sm text-gray-500 font-mono mb-1 flex items-center gap-1">
              <Calendar size={12} />
              {exp.period}
            </div>
            <div className="text-gray-600 text-xs flex items-center gap-1">
              <MapPin size={10} />
              {exp.location}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof personalInfo.experience)[0];
  index: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative grid grid-cols-[1fr_auto_1fr] gap-0 items-start">
      {/* Left card area */}
      <div className={isLeft ? "pr-8" : ""}>
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlowCard className="p-5" glowColor={exp.color}>
              <CardContent exp={exp} />
            </GlowCard>
          </motion.div>
        )}
      </div>

      {/* Center: dot + line */}
      <div className="flex flex-col items-center relative px-4">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.12 }}
          className="w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 bg-[#000008]"
          style={{
            borderColor: exp.color,
            boxShadow: `0 0 20px ${exp.color}70`,
          }}
        >
          <div
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ background: exp.color }}
          />
        </motion.div>

        <div className="text-center mt-2 space-y-0.5">
          <div className="text-xs text-gray-500 font-mono whitespace-nowrap">
            {exp.period.split("–")[0].trim()}
          </div>
        </div>
      </div>

      {/* Right card area */}
      <div className={!isLeft ? "pl-8" : ""}>
        {!isLeft && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlowCard className="p-5" glowColor={exp.color}>
              <CardContent exp={exp} />
            </GlowCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function CardContent({ exp }: { exp: (typeof personalInfo.experience)[0] }) {
  return (
    <>
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
          style={{ background: `${exp.color}25`, border: `1px solid ${exp.color}40` }}
        >
          {exp.logoPlaceholder}
        </div>
        <div>
          <h3 className="text-white font-semibold text-sm">{exp.company}</h3>
          <p className="text-xs" style={{ color: exp.color }}>
            {exp.role}
          </p>
        </div>
      </div>

      <p className="text-gray-500 text-xs mb-3 leading-relaxed">
        {exp.description}
      </p>

      <ul className="space-y-1.5 mb-4">
        {exp.bullets.map((bullet, i) => (
          <li key={i} className="flex items-start gap-2 text-gray-400 text-xs leading-relaxed">
            <div
              className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0"
              style={{ background: exp.color }}
            />
            {bullet}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5">
        {exp.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-0.5 rounded font-mono"
            style={{
              color: exp.color,
              background: `${exp.color}12`,
              border: `1px solid ${exp.color}25`,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </>
  );
}

function MobileExperience() {
  return (
    <div className="space-y-6 lg:hidden">
      {personalInfo.experience.map((exp, i) => (
        <motion.div
          key={exp.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
        >
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0 mt-1"
                style={{
                  background: exp.color,
                  boxShadow: `0 0 12px ${exp.color}80`,
                }}
              />
              {i < personalInfo.experience.length - 1 && (
                <div
                  className="w-px flex-1 mt-2 min-h-[20px]"
                  style={{ background: `${exp.color}30` }}
                />
              )}
            </div>
            <div className="pb-8 flex-1">
              <GlowCard className="p-5" glowColor={exp.color}>
                <CardContent exp={exp} />
              </GlowCard>
              <div className="mt-2 flex items-center gap-2 text-gray-600 text-xs font-mono">
                <Calendar size={10} />
                {exp.period}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-32 px-4 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-8 blur-[150px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }}
      />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeader
          tag="Experience"
          title="Professional Journey"
          subtitle="5+ years of building production systems across fashion retail, ed-tech, social platforms, and custom software."
        />

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <div
              className="w-full"
              style={{ background: "rgba(255,255,255,0.06)", height: "100%" }}
            />
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-cyan-400 via-purple-500 to-cyan-400"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-16">
            {personalInfo.experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <MobileExperience />
      </div>
    </section>
  );
}
