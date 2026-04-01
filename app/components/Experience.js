"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

export default function Experience() {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Add your experience data here
  const experiences = [
    {
      title: "React JS Developer",
      company: "Vagaro Technologies Pvt Ltd",
      location: "Ahmedabad, India",
      duration: "October 2024 - Present",
      description: [
        "Developing and maintaining user-friendly interfaces using React.js",
        "Collaborating with designers to improve UI/UX and enhance overall user experience",
        "Building reusable and scalable components for production applications",
        "Integrating APIs and handling dynamic data rendering in frontend applications"
      ],
    },
    {
      title: "React JS Developer",
      company: "Coder Infosys",
      location: "Surat, India",
      duration: "April 2022 - August 2024",
      description: [
        "Developed and maintained full-stack web applications using MERN stack",
        "Wrote unit tests for React components using cypress.",
        "Built responsive UIs with React and Tailwind CSS",
        "Participated in agile development processes and sprint planning",
      ],
    }
  ];

  return (
    <section
      id="experience"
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
            Career Journey
          </motion.span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4"
            style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
          >
            My Experience
          </h2>
          <p
            className="text-sm md:text-lg max-w-2xl mx-auto"
            style={{ color: isDark ? "#94a3b8" : "#718096" }}
          >
            A timeline of my professional journey and the roles that shaped my expertise
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 transform md:-translate-x-1/2"
            style={{ backgroundColor: isDark ? "#374151" : "#e2e8f0" }}
          />

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full transform -translate-x-1/2 z-10 border-4"
                  style={{
                    backgroundColor: isDark ? "#14b8a6" : "#0d9488",
                    borderColor: isDark ? "#0a0f1a" : "#fafafa"
                  }}
                />

                {/* Content Card */}
                <div className={`md:w-1/2 ml-10 md:ml-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <motion.div
                    className="p-5 sm:p-6 rounded-2xl"
                    style={{
                      backgroundColor: isDark ? "#111827" : "#ffffff",
                      boxShadow: isDark
                        ? "0 10px 30px -10px rgba(0, 0, 0, 0.4)"
                        : "0 10px 30px -10px rgba(0, 0, 0, 0.1)",
                    }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: isDark
                        ? "0 20px 40px -15px rgba(0, 0, 0, 0.5)"
                        : "0 20px 40px -15px rgba(0, 0, 0, 0.15)",
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Job Title */}
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="p-2 rounded-xl flex-shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${isDark ? "rgba(20, 184, 166, 0.15)" : "rgba(13, 148, 136, 0.1)"
                            }, ${isDark ? "rgba(251, 146, 60, 0.15)" : "rgba(249, 115, 22, 0.1)"
                            })`
                        }}
                      >
                        <FiBriefcase
                          className="w-5 h-5"
                          style={{ color: isDark ? "#14b8a6" : "#0d9488" }}
                        />
                      </div>
                      <div>
                        <h3
                          className="font-bold text-lg sm:text-xl"
                          style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
                        >
                          {exp.title}
                        </h3>
                        <p
                          className={`font-semibold text-sm sm:text-base ${isDark ? 'gradient-text-dark' : 'gradient-text-light'}`}
                        >
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-3 mb-4">
                      <span
                        className="flex items-center gap-1.5 text-xs sm:text-sm"
                        style={{ color: isDark ? "#94a3b8" : "#718096" }}
                      >
                        <FiCalendar className="w-4 h-4" />
                        {exp.duration}
                      </span>
                      <span
                        className="flex items-center gap-1.5 text-xs sm:text-sm"
                        style={{ color: isDark ? "#94a3b8" : "#718096" }}
                      >
                        <FiMapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm"
                          style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                            style={{ backgroundColor: isDark ? "#14b8a6" : "#0d9488" }}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
