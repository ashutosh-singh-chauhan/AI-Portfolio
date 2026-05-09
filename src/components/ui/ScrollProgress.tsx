"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9999] h-[2px] origin-left"
      style={{
        scaleX: scrollYProgress,
        background: "linear-gradient(90deg, #00f5ff, #a855f7, #00f5ff)",
        boxShadow: "0 0 10px #00f5ff, 0 0 20px rgba(0,245,255,0.5)",
      }}
    />
  );
}
