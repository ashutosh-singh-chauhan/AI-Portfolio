"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const dotX = useSpring(cursorX, { damping: 30, stiffness: 800 });
  const dotY = useSpring(cursorY, { damping: 30, stiffness: 800 });
  const ringX = useSpring(cursorX, { damping: 50, stiffness: 200 });
  const ringY = useSpring(cursorY, { damping: 50, stiffness: 200 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setIsMobile(mq.matches);
    if (mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);
    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);

    const applyHoverListeners = () => {
      const targets = document.querySelectorAll<Element>(
        "a, button, [data-hover]"
      );
      targets.forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovering(true));
        el.addEventListener("mouseleave", () => setIsHovering(false));
      });
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    applyHoverListeners();

    const observer = new MutationObserver(applyHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      observer.disconnect();
    };
  }, [cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed z-[9999] pointer-events-none top-0 left-0"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: isClicking ? 0.6 : isHovering ? 0 : 1, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.12 }}
      >
        <div
          className="w-2.5 h-2.5 rounded-full bg-cyan-400"
          style={{ boxShadow: "0 0 8px #00f5ff, 0 0 16px #00f5ff" }}
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="fixed z-[9998] pointer-events-none top-0 left-0"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: isHovering ? 2.5 : isClicking ? 0.8 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.25 }}
      >
        <div
          className="w-8 h-8 rounded-full border border-cyan-400/60"
          style={{ boxShadow: "0 0 12px rgba(0,245,255,0.25)" }}
        />
      </motion.div>
    </>
  );
}
