"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiRedux,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiGit,
  SiCypress,
  SiMui,
} from "react-icons/si";

const skills = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#000000" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Redux", icon: SiRedux, color: "#764ABC" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Cypress", icon: SiCypress, color: "#17202C" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Material UI", icon: SiMui, color: "#007FFF" },
];

export default function Skills() {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: isDark ? "#0a0f1a" : "#fafafa" }}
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
            Expertise
          </motion.span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4"
            style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
          >
            Skills & Technologies
          </h2>
          <p
            className="text-sm md:text-lg max-w-2xl mx-auto"
            style={{ color: isDark ? "#94a3b8" : "#718096" }}
          >
            Here are the technologies I work with to build modern, scalable applications
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.05,
                y: -5,
              }}
              className="p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl text-center cursor-pointer group"
              style={{
                backgroundColor: isDark ? "#111827" : "#ffffff",
                boxShadow: isDark
                  ? "0 10px 30px -10px rgba(0, 0, 0, 0.4)"
                  : "0 10px 30px -10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="flex justify-center mb-2 sm:mb-3"
              >
                <skill.icon
                  className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9"
                  style={{ color: isDark ? skill.color : skill.color }}
                />
              </motion.div>
              <p
                className="text-[10px] sm:text-xs md:text-sm font-medium"
                style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
              >
                {skill.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}