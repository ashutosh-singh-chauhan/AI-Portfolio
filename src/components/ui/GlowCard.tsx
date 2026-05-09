"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  tilt?: boolean;
}

export default function GlowCard({
  children,
  className,
  glowColor = "#00f5ff",
  tilt = false,
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [rotateXY, setRotateXY] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    if (tilt) {
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      setRotateXY({
        x: ((y - cy) / cy) * -8,
        y: ((x - cx) / cx) * 8,
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateXY({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={tilt ? { rotateX: rotateXY.x, rotateY: rotateXY.y } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      style={{
        background: "rgba(5, 5, 20, 0.6)",
        backdropFilter: "blur(20px)",
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative rounded-2xl border border-white/10 overflow-hidden",
        className
      )}
      whileHover={!tilt ? { scale: 1.01 } : {}}
    >
      {/* Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 rounded-2xl"
        style={{
          background: isHovered
            ? `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${glowColor}18, transparent 70%)`
            : "transparent",
        }}
      />

      {/* Border shine */}
      <div
        className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          boxShadow: `inset 0 0 30px ${glowColor}10`,
          border: `1px solid ${glowColor}25`,
        }}
      />

      {children}
    </motion.div>
  );
}
