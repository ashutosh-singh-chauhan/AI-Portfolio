"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import dynamic from "next/dynamic";
import { TypeAnimation } from "react-type-animation";
import { Download, ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import MagneticButton from "@/components/ui/MagneticButton";
import { personalInfo } from "@/data/portfolio";

const HeroCanvas = dynamic(
  () => import("@/components/three/HeroCanvas"),
  { ssr: false }
);

const HUD_LINES = [
  "NEURAL LINK ESTABLISHED",
  "AI CORE: ONLINE",
  "STACK: MERN + AI",
];

function HUDCorner({
  position,
}: {
  position: "tl" | "tr" | "bl" | "br";
}) {
  const classes = {
    tl: "top-6 left-6",
    tr: "top-6 right-6",
    bl: "bottom-20 left-6",
    br: "bottom-20 right-6",
  }[position];

  const borders = {
    tl: "border-t-2 border-l-2",
    tr: "border-t-2 border-r-2",
    bl: "border-b-2 border-l-2",
    br: "border-b-2 border-r-2",
  }[position];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={`absolute ${classes} w-12 h-12 border-cyan-400/60 ${borders}`}
    />
  );
}

function GlowOrb({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 30, stiffness: 150 });
  const springY = useSpring(y, { damping: 30, stiffness: 150 });

  useEffect(() => {
    x.set(mouseX);
    y.set(mouseY);
  }, [mouseX, mouseY, x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
      style={{ x: springX, y: springY }}
    >
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,102,255,0.06) 0%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.4 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#000008] flex items-center justify-center"
    >
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <HeroCanvas />
      </div>

      {/* Ambient grid */}
      <div
        className="absolute inset-0 z-[1] opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(0,0,8,0.8) 100%)",
        }}
      />

      {/* Mouse follow glow */}
      <GlowOrb mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* HUD Corners */}
      <div className="absolute inset-0 z-[3] pointer-events-none">
        <HUDCorner position="tl" />
        <HUDCorner position="tr" />
        <HUDCorner position="bl" />
        <HUDCorner position="br" />

        {/* Status line top */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-3 font-mono text-[11px] text-cyan-400/70 tracking-widest"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          SYSTEM ONLINE · v2035.1
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        </motion.div>

        {/* Coordinate readout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-24 right-6 font-mono text-[10px] text-white/20 text-right space-y-1 hidden md:block"
        >
          <div>LAT: 12.9716° N</div>
          <div>LON: 77.5946° E</div>
          <div>ALT: 920M</div>
        </motion.div>

        {/* Left side HUD lines */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute left-6 top-1/2 -translate-y-1/2 font-mono text-[10px] text-white/15 space-y-2 hidden lg:block"
        >
          {HUD_LINES.map((line, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-4 h-px bg-cyan-400/30" />
              {line}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-[4] text-center px-4 max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Tag */}
          <motion.div variants={itemVariants}>
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 text-cyan-400 text-xs font-mono tracking-widest uppercase"
              style={{ background: "rgba(0,245,255,0.06)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Full Stack · MERN · AI Engineer
            </span>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants} className="overflow-hidden">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none">
              <span
                className="inline-block"
                style={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #b0c4de 50%, #00f5ff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {personalInfo.firstName}
              </span>
              <br />
              <span
                className="inline-block"
                style={{
                  background:
                    "linear-gradient(135deg, #00f5ff 0%, #a855f7 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 30px rgba(0,245,255,0.4))",
                }}
              >
                {personalInfo.lastName}
              </span>
            </h1>
          </motion.div>

          {/* Typing role */}
          <motion.div variants={itemVariants} className="h-10">
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 font-light">
              <TypeAnimation
                sequence={[
                  "Full Stack MERN Engineer",
                  2000,
                  "AI Solutions Builder",
                  2000,
                  "Next.js Specialist",
                  2000,
                  "React Performance Expert",
                  2000,
                  "Node.js Architect",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                style={{
                  background: "linear-gradient(90deg, #00f5ff, #a855f7)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              />
            </p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl"
          >
            {personalInfo.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center p-3 rounded-xl border border-white/8"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <span
                  className="text-2xl sm:text-3xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, #00f5ff, #a855f7)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </span>
                <span className="text-xs text-gray-500 mt-1 text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <MagneticButton
              variant="primary"
              className="text-sm px-8 py-3.5"
              onClick={() => {
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View My Work <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              className="text-sm px-8 py-3.5"
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV <Download size={16} />
            </MagneticButton>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex gap-4 mt-2">
            {[
              { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
              { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 text-gray-500 hover:text-cyan-400 hover:border-cyan-400/40 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.03)" }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[4] flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 font-mono tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-cyan-400/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
