"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionHeader from "@/components/ui/SectionHeader";
import { personalInfo } from "@/data/portfolio";

function InputField({
  label,
  type = "text",
  value,
  onChange,
  name,
  required,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  name: string;
  required?: boolean;
}) {
  const [focused, setIsFocused] = useState(false);
  const hasValue = value.length > 0;
  const Tag = type === "textarea" ? "textarea" : "input";

  return (
    <div className="relative">
      <label
        className="absolute left-4 transition-all duration-300 pointer-events-none z-10"
        style={{
          top: focused || hasValue ? "8px" : type === "textarea" ? "16px" : "50%",
          transform: focused || hasValue || type === "textarea" ? "translateY(0) scale(0.8)" : "translateY(-50%)",
          transformOrigin: "left",
          color: focused ? "#00f5ff" : "#666",
          fontSize: focused || hasValue ? "11px" : "14px",
        }}
      >
        {label}
        {required && <span className="text-cyan-400 ml-0.5">*</span>}
      </label>

      <Tag
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...(type !== "textarea" ? { type } : {})}
        {...(type === "textarea" ? { rows: 5 } : {})}
        className="w-full bg-transparent border rounded-xl px-4 text-white text-sm outline-none transition-all duration-300 resize-none"
        style={{
          paddingTop: type === "textarea" ? "28px" : "28px",
          paddingBottom: type === "textarea" ? "12px" : "12px",
          borderColor: focused ? "rgba(0,245,255,0.5)" : "rgba(255,255,255,0.1)",
          background: focused ? "rgba(0,245,255,0.03)" : "rgba(255,255,255,0.02)",
          boxShadow: focused ? "0 0 20px rgba(0,245,255,0.08)" : "none",
        }}
      />
    </div>
  );
}

function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handle = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    el.addEventListener("mousemove", handle);
    return () => el.removeEventListener("mousemove", handle);
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
      <div
        className="absolute pointer-events-none transition-opacity duration-300 rounded-full"
        style={{
          left: pos.x,
          top: pos.y,
          width: 400,
          height: 400,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(0,102,255,0.06), transparent 70%)",
        }}
      />
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const socials = [
    { icon: FaGithub, label: "GitHub", href: personalInfo.github, color: "#ffffff" },
    { icon: FaLinkedin, label: "LinkedIn", href: personalInfo.linkedin, color: "#0077b5" },
    { icon: Mail, label: "Email", href: `mailto:${personalInfo.email}`, color: "#00f5ff" },
  ];

  return (
    <section id="contact" className="relative py-32 px-4 overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-8 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #00f5ff, transparent)" }}
      />

      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Contact"
          title="Let's Build Together"
          subtitle="Available for full-time roles, freelance projects, and collaborations. Let's create something extraordinary."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* Status */}
            <div
              className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl border border-green-500/20"
              style={{ background: "rgba(34,197,94,0.06)" }}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-medium">
                  Available for opportunities
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-gray-300 leading-relaxed">
                I&apos;m a Full Stack MERN Engineer based in Bengaluru, passionate
                about building AI-powered products and scalable web applications.
                Currently open to exciting new roles and collaborations.
              </p>

              {[
                { icon: Mail, label: personalInfo.email, color: "#00f5ff" },
                { icon: MapPin, label: personalInfo.location, color: "#a855f7" },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-3 text-gray-400">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label !== "Email" ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white transition-all text-sm"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  whileHover={{
                    scale: 1.05,
                    borderColor: `${color}50`,
                    backgroundColor: `${color}10`,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} style={{ color }} />
                  <span>{label}</span>
                </motion.a>
              ))}
            </div>

            {/* HUD decoration */}
            <div
              className="p-4 rounded-xl border border-cyan-500/20 font-mono text-xs space-y-1"
              style={{ background: "rgba(0,245,255,0.03)" }}
            >
              <div className="text-cyan-400/60">// response_time.config</div>
              <div className="text-gray-500">
                average_response:{" "}
                <span className="text-cyan-400">&lt; 24 hours</span>
              </div>
              <div className="text-gray-500">
                preferred_contact:{" "}
                <span className="text-cyan-400">email | linkedin</span>
              </div>
              <div className="text-gray-500">
                timezone:{" "}
                <span className="text-cyan-400">IST (UTC+5:30)</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="relative rounded-3xl border border-white/10 overflow-hidden"
              style={{ background: "rgba(5,5,20,0.7)", backdropFilter: "blur(20px)" }}
            >
              <MouseGlow />

              <div className="relative z-10 p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-center gap-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      >
                        <CheckCircle
                          size={56}
                          className="text-cyan-400"
                          style={{ filter: "drop-shadow(0 0 20px #00f5ff)" }}
                        />
                      </motion.div>
                      <h3 className="text-white text-xl font-semibold">
                        Message Sent!
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Thanks for reaching out. I&apos;ll get back to you within 24
                        hours.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ name: "", email: "", subject: "", message: "" });
                        }}
                        className="text-cyan-400 text-sm underline underline-offset-4 hover:text-cyan-300 transition-colors"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <h3 className="text-white font-semibold text-lg mb-6">
                        Send a Message
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <InputField
                          label="Your Name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                        <InputField
                          label="Email Address"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <InputField
                        label="Subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                      />

                      <InputField
                        label="Message"
                        name="message"
                        type="textarea"
                        value={form.message}
                        onChange={handleChange}
                        required
                      />

                      {error && (
                        <p className="text-red-400 text-sm px-1">{error}</p>
                      )}

                      <motion.button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-xl font-semibold text-white text-sm flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60"
                        style={{
                          background: loading
                            ? "rgba(0,102,255,0.5)"
                            : "linear-gradient(135deg, #0066ff, #00f5ff)",
                          boxShadow: loading
                            ? "none"
                            : "0 0 25px rgba(0,245,255,0.3)",
                        }}
                        whileHover={!loading ? { scale: 1.02 } : {}}
                        whileTap={!loading ? { scale: 0.98 } : {}}
                      >
                        {loading ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                            />
                            Transmitting...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Send Message
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
