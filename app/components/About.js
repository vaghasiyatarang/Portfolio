"use client";

import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FiCode, FiServer, FiDatabase } from "react-icons/fi";

export default function About() {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: FiCode,
      title: "Frontend",
      desc: "React, Next.js, Redux, Tailwind CSS",
      color: isDark ? "#14b8a6" : "#0d9488",
    },
    {
      icon: FiServer,
      title: "Backend",
      desc: "Node.js, Express, REST APIs",
      color: isDark ? "#fb923c" : "#f97316",
    },
    {
      icon: FiDatabase,
      title: "Database",
      desc: "MongoDB, Mongoose",
      color: isDark ? "#14b8a6" : "#0d9488",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: isDark ? "#111827" : "#f0f4f8" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <motion.span
            className={`inline-block text-sm font-semibold tracking-wider uppercase mb-4 ${isDark ? 'gradient-text-dark' : 'gradient-text-light'}`}
          >
            Introduction
          </motion.span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4"
            style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
          >
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed mb-4 md:mb-6"
              style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
            >
              I’m a{" "}
              <span className={`font-semibold ${isDark ? 'gradient-text-dark' : 'gradient-text-light'}`}>
                Full-Stack MERN Developer
              </span>{" "}
              with 4+ years of experience building scalable, user-friendly web applications. I build complete features from UI to backend in a clean and structured way, creating responsive interfaces and reliable backend services.
            </p>
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed mb-4 md:mb-6"
              style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
            >
              I’ve worked on real-world production systems, including an NFC-enabled digital card platform built with Next.js, where I handled everything from API development to database design and secure authentication. Currently, I work as a React.js Developer at Vagaro, focusing on improving user experience and building high-quality interfaces.
            </p>
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed mb-4 md:mb-6"
              style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
            >
              My core tech stack includes JavaScript, TypeScript, React.js, Next.js, Node.js, and MongoDB.
            </p>
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed"
              style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
            >
              I enjoy solving complex problems, writing clean and maintainable code, and continuously learning new technologies to build better products.
            </p>
          </motion.div>

          {/* Highlights Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="p-4 sm:p-5 rounded-2xl flex items-start gap-3 sm:gap-4"
                style={{
                  backgroundColor: isDark ? "#1f2937" : "#ffffff",
                  boxShadow: isDark
                    ? "0 10px 30px -10px rgba(0, 0, 0, 0.4)"
                    : "0 10px 30px -10px rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  className="p-2.5 sm:p-3 rounded-xl"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <item.icon size={20} className="sm:w-6 sm:h-6" style={{ color: item.color }} />
                </div>
                <div>
                  <h3
                    className="font-semibold text-base sm:text-lg mb-1"
                    style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: isDark ? "#94a3b8" : "#718096" }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}