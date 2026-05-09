"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { testimonials } from "@/data/portfolio";

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0];
}) {
  return (
    <div
      className="flex-shrink-0 w-80 sm:w-96 p-5 rounded-2xl border border-white/8 mx-3"
      style={{
        background: "rgba(5,5,20,0.7)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            size={12}
            className="fill-amber-400 text-amber-400"
          />
        ))}
      </div>

      <p className="text-gray-300 text-sm leading-relaxed mb-5 italic">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${testimonial.color}60, ${testimonial.color}30)`,
            border: `1px solid ${testimonial.color}40`,
          }}
        >
          {testimonial.avatar}
        </div>
        <div>
          <div className="text-white text-sm font-medium">{testimonial.name}</div>
          <div className="text-gray-500 text-xs">
            {testimonial.role} · {testimonial.company}
          </div>
        </div>
        <div
          className="ml-auto w-1.5 h-1.5 rounded-full"
          style={{ background: testimonial.color, boxShadow: `0 0 6px ${testimonial.color}` }}
        />
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  speed = 30,
}: {
  items: typeof testimonials;
  direction?: "left" | "right";
  speed?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="flex overflow-hidden">
      <motion.div
        className="flex"
        animate={{
          x: direction === "left" ? [0, `-${50}%`] : [`-${50}%`, 0],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
      >
        {doubled.map((item, i) => (
          <TestimonialCard key={`${item.id}-${i}`} testimonial={item} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const row1 = testimonials.slice(0, half);
  const row2 = testimonials.slice(half);

  return (
    <section className="relative py-32 overflow-hidden">
      {/* BG */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(0,245,255,0.02) 50%, transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 mb-16">
        <SectionHeader
          tag="Testimonials"
          title="Voices of Collaboration"
          subtitle="What colleagues and clients say about working with me."
        />
      </div>

      {/* Marquee rows */}
      <div className="space-y-4">
        <MarqueeRow items={row1.length ? row1 : testimonials} direction="left" speed={40} />
        <MarqueeRow
          items={row2.length ? row2 : [...testimonials].reverse()}
          direction="right"
          speed={35}
        />
      </div>

      {/* Edge fade overlays */}
      <div
        className="absolute top-0 left-0 w-32 h-full pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(90deg, #000008, transparent)",
        }}
      />
      <div
        className="absolute top-0 right-0 w-32 h-full pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(270deg, #000008, transparent)",
        }}
      />
    </section>
  );
}
