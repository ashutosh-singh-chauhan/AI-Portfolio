"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { wordReveal } from "@/animations/variants";

interface AnimatedTextProps {
  text: string;
  className?: string;
  once?: boolean;
  delay?: number;
  stagger?: number;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export function AnimatedText({
  text,
  className,
  once = true,
  delay = 0,
  stagger = 0.04,
  tag: Tag = "p",
}: AnimatedTextProps) {
  const words = text.split(" ");

  return (
    <Tag className={cn("overflow-hidden", className)}>
      <motion.span
        className="inline-flex flex-wrap gap-x-[0.3em]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: stagger, delayChildren: delay },
          },
        }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block overflow-hidden"
            variants={{
              hidden: {},
              visible: {},
            }}
          >
            <motion.span className="inline-block" variants={wordReveal}>
              {word}
            </motion.span>
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}

export function GlitchText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-block", className)}>
      <span className="relative z-10">{text}</span>
      <span
        className="absolute inset-0 text-cyan-400 opacity-0 hover:opacity-30 transition-opacity duration-100"
        style={{ clipPath: "inset(0 0 50% 0)" }}
        aria-hidden
      >
        {text}
      </span>
      <span
        className="absolute inset-0 text-purple-400 opacity-0 hover:opacity-20 transition-opacity duration-100"
        style={{ clipPath: "inset(50% 0 0 0)", transform: "translateX(-2px)" }}
        aria-hidden
      >
        {text}
      </span>
    </span>
  );
}
