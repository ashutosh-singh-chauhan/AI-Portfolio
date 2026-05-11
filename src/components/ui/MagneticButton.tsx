"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  target?: string;
  rel?: string;
}

const primaryStyle = {
  background: "linear-gradient(135deg, #0066ff, #00f5ff)",
  boxShadow: "0 0 20px rgba(0,245,255,0.3), 0 0 40px rgba(0,102,255,0.2)",
};

const secondaryStyle = { background: "rgba(0,245,255,0.05)" };

export default function MagneticButton({
  children,
  className,
  onClick,
  variant = "primary",
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const aRef = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const getRect = () =>
    (href ? aRef.current : btnRef.current)?.getBoundingClientRect();

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = getRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPos({ x: (e.clientX - cx) * 0.35, y: (e.clientY - cy) * 0.35 });
  };

  const variantClass = {
    primary: "text-white font-semibold",
    secondary: "border border-cyan-500/60 text-cyan-400 hover:border-cyan-400",
    ghost: "text-white/80 hover:text-white",
  }[variant];

  const baseProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: () => setPos({ x: 0, y: 0 }),
    animate: { x: pos.x, y: pos.y },
    transition: { type: "spring" as const, stiffness: 500, damping: 28 },
    className: cn(
      "relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm overflow-hidden transition-all duration-300",
      variantClass,
      className
    ),
    style:
      variant === "primary"
        ? primaryStyle
        : variant === "secondary"
        ? secondaryStyle
        : {},
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
  };

  if (href) {
    return (
      <motion.a ref={aRef} href={href} target={target} rel={rel} {...baseProps}>
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        {variant === "primary" && (
          <motion.span
            className="absolute inset-0 rounded-xl opacity-0"
            style={{ background: "linear-gradient(135deg, #00f5ff, #a855f7)" }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </motion.a>
    );
  }

  return (
    <motion.button ref={btnRef} onClick={onClick} {...baseProps}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "primary" && (
        <motion.span
          className="absolute inset-0 rounded-xl opacity-0"
          style={{ background: "linear-gradient(135deg, #00f5ff, #a855f7)" }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      )}
    </motion.button>
  );
}
