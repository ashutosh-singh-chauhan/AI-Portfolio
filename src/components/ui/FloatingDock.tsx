"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Code2, Briefcase, Clock, MessageSquare } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", href: "#hero" },
  { icon: User, label: "About", href: "#about" },
  { icon: Code2, label: "Skills", href: "#skills" },
  { icon: Briefcase, label: "Projects", href: "#projects" },
  { icon: Clock, label: "Experience", href: "#experience" },
  { icon: MessageSquare, label: "Contact", href: "#contact" },
];

export default function FloatingDock() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="flex items-center gap-1 px-3 py-2 rounded-2xl border border-white/10"
        style={{
          background: "rgba(5, 5, 20, 0.85)",
          backdropFilter: "blur(24px)",
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.05), 0 8px 32px rgba(0,0,0,0.5), 0 0 40px rgba(0,245,255,0.08)",
        }}
      >
        {navItems.map((item, i) => (
          <div key={item.label} className="relative">
            <motion.button
              onClick={() => handleNav(item.href)}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl transition-colors"
              style={{
                background:
                  hoveredIdx === i ? "rgba(0,245,255,0.12)" : "transparent",
              }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
            >
              <item.icon
                size={18}
                className={
                  hoveredIdx === i ? "text-cyan-400" : "text-gray-500"
                }
              />
              {hoveredIdx === i && (
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  layoutId="dock-highlight"
                  style={{
                    background: "rgba(0,245,255,0.06)",
                    boxShadow: "inset 0 0 12px rgba(0,245,255,0.2)",
                  }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </motion.button>

            <AnimatePresence>
              {hoveredIdx === i && (
                <motion.span
                  initial={{ opacity: 0, y: 4, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute -top-9 left-1/2 -translate-x-1/2 text-xs text-cyan-400 whitespace-nowrap px-2 py-1 rounded-lg border border-cyan-400/20 font-mono"
                  style={{ background: "rgba(0,245,255,0.08)" }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.nav>
  );
}
