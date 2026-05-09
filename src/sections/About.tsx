"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Mail, Phone, Award } from "lucide-react";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { personalInfo } from "@/data/portfolio";

const codeSnippet = `// ashutosh.config.ts
const engineer = {
  name: "Ashutosh Chauhan",
  stack: ["MERN", "AI", "Cloud"],
  passion: "Building scalable AI products",
  currently: "@ H&M Bengaluru",
  open: true, // to new opportunities
};

export default engineer;`;

function CodeCard() {
  return (
    <GlowCard
      className="p-5 font-mono text-sm leading-relaxed hidden lg:block"
      glowColor="#a855f7"
    >
      <div className="flex items-center gap-1.5 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-500/70" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <div className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-2 text-gray-500 text-xs">ashutosh.config.ts</span>
      </div>
      <pre className="text-xs sm:text-sm whitespace-pre-wrap">
        {codeSnippet.split("\n").map((line, i) => {
          const isComment = line.trim().startsWith("//");
          const isKey = line.includes(":");
          return (
            <div key={i}>
              {isComment ? (
                <span className="text-gray-600">{line}</span>
              ) : (
                <span>
                  {line.split(":").map((part, j) => (
                    <span
                      key={j}
                      className={
                        j === 0 && isKey
                          ? "text-cyan-400"
                          : j > 0
                          ? "text-purple-300"
                          : "text-white/70"
                      }
                    >
                      {j > 0 ? ":" : ""}
                      {part}
                    </span>
                  ))}
                </span>
              )}
            </div>
          );
        })}
      </pre>
    </GlowCard>
  );
}

function StatBadge({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div
      className="flex items-center gap-3 p-3 rounded-xl border border-white/8"
      style={{ background: "rgba(255,255,255,0.03)" }}
    >
      <div
        className="w-1 h-8 rounded-full"
        style={{ background: color }}
      />
      <div>
        <div className="text-white font-semibold text-lg">{value}</div>
        <div className="text-gray-500 text-xs">{label}</div>
      </div>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" className="relative py-32 px-4 overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-1/2 left-0 w-80 h-80 -translate-y-1/2 rounded-full opacity-10 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #a855f7, transparent)" }}
      />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeader
          tag="About Me"
          title="Crafting Digital"
          subtitle="5+ years of engineering AI-powered web products, from ed-tech platforms to enterprise fashion retail."
          align="left"
          titleClassName="text-white"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: text */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                {personalInfo.about}
              </p>
              <p className="text-gray-400 leading-relaxed">
                Currently engineering AI-driven tools at{" "}
                <span className="text-cyan-400 font-medium">H&M</span> —
                building resume scanners with OpenAI, semantic cloth matchers
                with Google Gemini, and world-class COE platforms with Next.js
                14.
              </p>
            </motion.div>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-3"
            >
              {[
                { icon: MapPin, text: personalInfo.location, color: "#00f5ff" },
                { icon: Mail, text: personalInfo.email, color: "#a855f7" },
                { icon: Phone, text: personalInfo.phone, color: "#22c55e" },
              ].map(({ icon: Icon, text, color }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Icon size={16} style={{ color }} />
                  <span className="text-sm">{text}</span>
                </div>
              ))}
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid grid-cols-2 gap-3"
            >
              <StatBadge label="Years Experience" value="5+" color="#00f5ff" />
              <StatBadge label="Projects Built" value="20+" color="#a855f7" />
              <StatBadge label="Companies" value="4" color="#22c55e" />
              <StatBadge label="Certifications" value="4" color="#f59e0b" />
            </motion.div>
          </div>

          {/* Right: visual cards */}
          <motion.div style={{ y }} className="space-y-6">
            <CodeCard />

            {/* Education cards */}
            <div className="space-y-4">
              {personalInfo.education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <GlowCard className="p-4 flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                      style={{ background: "rgba(0,245,255,0.1)" }}
                    >
                      {edu.icon}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">
                        {edu.institution}
                      </div>
                      <div className="text-gray-400 text-xs mt-0.5">
                        {edu.degree}
                      </div>
                      <div className="text-gray-600 text-xs mt-1">
                        {edu.period}
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {edu.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-xs px-2 py-0.5 rounded-full border border-cyan-500/20 text-cyan-400"
                            style={{ background: "rgba(0,245,255,0.05)" }}
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </GlowCard>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <GlowCard className="p-4" glowColor="#f59e0b">
                <div className="flex items-center gap-2 mb-3">
                  <Award size={16} className="text-amber-400" />
                  <span className="text-white text-sm font-semibold">
                    Certifications
                  </span>
                </div>
                <div className="space-y-2">
                  {personalInfo.certifications.map((cert) => (
                    <div
                      key={cert.name}
                      className="flex items-center gap-2 text-gray-400 text-xs"
                    >
                      <div className="w-1 h-1 rounded-full bg-amber-400 flex-shrink-0" />
                      {cert.name}
                      {cert.id && (
                        <span className="text-gray-600 font-mono">
                          · {cert.id}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
