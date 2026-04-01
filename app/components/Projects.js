"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { projects } from "../data/projects";
import { FiExternalLink, FiGithub, FiCode, FiInfo, FiX } from "react-icons/fi";

// Tech icon colors
const getTechColor = (tech) => {
  const colors = {
    "React": "#61DAFB",
    "Node.js": "#339933",
    "MongoDB": "#47A248",
    "Express": "#000000",
    "Redux": "#764ABC",
    "Next.js": "#000000",
    "Socket.io": "#010101",
    "Tailwind CSS": "#06B6D4",
    "JWT": "#000000",
    "Stripe": "#635BFF",
    "Cloudinary": "#3448C5",
    "PostgreSQL": "#4169E1",
    "Chart.js": "#FF6384",
    "OAuth": "#EB5424",
    "Swagger": "#85EA2D",
  };
  return colors[tech] || "#14b8a6";
};

export default function Projects() {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [flippedCard, setFlippedCard] = useState(null);

  const toggleFlip = (index) => {
    setFlippedCard(prev => prev === index ? null : index);
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: isDark ? "#111827" : "#f0f4f8" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.span
            className={`inline-block text-sm font-semibold tracking-wider uppercase mb-4 ${isDark ? 'gradient-text-dark' : 'gradient-text-light'}`}
          >
            Portfolio
          </motion.span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4"
            style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
          >
            Featured Projects
          </h2>
          <p
            className="text-sm md:text-lg max-w-2xl mx-auto"
            style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
          >
            Click &quot;View Details&quot; to see the full project description
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => {
            const isFlipped = flippedCard === index;
            
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-[380px] sm:h-[400px]"
                style={{ perspective: "1000px" }}
              >
                <div 
                  className="relative w-full h-full"
                  style={{
                    transformStyle: "preserve-3d",
                    transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front Side */}
                  <div
                    className="absolute inset-0 flex flex-col rounded-2xl overflow-hidden"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      backgroundColor: isDark ? "#1f2937" : "#ffffff",
                      boxShadow: isDark
                        ? "0 10px 40px -15px rgba(0, 0, 0, 0.5)"
                        : "0 10px 40px -15px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    {/* Gradient Header */}
                    <div 
                      className="h-28 sm:h-32 relative overflow-hidden flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${isDark ? "#14b8a6" : "#0d9488"}, ${isDark ? "#fb923c" : "#f97316"})`,
                      }}
                    >
                      {/* Decorative Elements */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-3 left-3 w-12 h-12 border-2 border-white rounded-full" />
                        <div className="absolute bottom-3 right-3 w-20 h-20 border-2 border-white rounded-full" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                          <FiCode className="w-10 h-10 text-white opacity-30" />
                        </div>
                      </div>
                      
                      {/* Project Number */}
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <span className="text-white font-bold text-xs">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-5 flex flex-col flex-grow">
                      <h3
                        className="text-lg sm:text-xl font-bold mb-3"
                        style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
                      >
                        {project.title}
                      </h3>
                      
                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                        {project.tech?.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full font-medium flex items-center gap-1"
                            style={{
                              backgroundColor: isDark ? "rgba(20, 184, 166, 0.15)" : "rgba(13, 148, 136, 0.1)",
                              color: isDark ? "#14b8a6" : "#0d9488",
                            }}
                          >
                            <span 
                              className="w-1.5 h-1.5 rounded-full" 
                              style={{ backgroundColor: getTechColor(tech) }}
                            />
                            {tech}
                          </span>
                        ))}
                        {project.tech?.length > 4 && (
                          <span
                            className="text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full font-medium"
                            style={{
                              backgroundColor: isDark ? "rgba(251, 146, 60, 0.15)" : "rgba(249, 115, 22, 0.1)",
                              color: isDark ? "#fb923c" : "#f97316",
                            }}
                          >
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Spacer */}
                      <div className="flex-grow" />

                      {/* Action Buttons */}
                      <div className="flex gap-2 sm:gap-3 mb-3">
                        {project.link && project.link !== "#" && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-white hover:opacity-90 transition-opacity"
                            style={{
                              background: `linear-gradient(135deg, ${isDark ? "#14b8a6" : "#0d9488"}, ${isDark ? "#0d9488" : "#0f766e"})`,
                            }}
                          >
                            <FiExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {project.github && project.github !== "#" && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 rounded-xl font-medium text-xs sm:text-sm border-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                            style={{
                              borderColor: isDark ? "#374151" : "#e5e7eb",
                              color: isDark ? "#f1f5f9" : "#1a202c",
                            }}
                          >
                            <FiGithub className="w-3.5 h-3.5" />
                            <span>Source</span>
                          </a>
                        )}
                      </div>

                      {/* View Details Button */}
                      <button
                        onClick={() => toggleFlip(index)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-xs sm:text-sm border-2 border-dashed transition-colors"
                        style={{
                          borderColor: isDark ? "#374151" : "#e5e7eb",
                          color: isDark ? "#94a3b8" : "#64748b",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = isDark ? "#14b8a6" : "#0d9488";
                          e.currentTarget.style.color = isDark ? "#14b8a6" : "#0d9488";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = isDark ? "#374151" : "#e5e7eb";
                          e.currentTarget.style.color = isDark ? "#94a3b8" : "#64748b";
                        }}
                      >
                        <FiInfo className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </button>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div
                    className="absolute inset-0 flex flex-col rounded-2xl overflow-hidden"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      backgroundColor: isDark ? "#1f2937" : "#ffffff",
                      boxShadow: isDark
                        ? "0 10px 40px -15px rgba(0, 0, 0, 0.5)"
                        : "0 10px 40px -15px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    {/* Header with gradient bar */}
                    <div 
                      className="h-2 flex-shrink-0"
                      style={{
                        background: `linear-gradient(90deg, ${isDark ? "#14b8a6" : "#0d9488"}, ${isDark ? "#fb923c" : "#f97316"})`,
                      }}
                    />
                    
                    <div className="p-5 sm:p-6 flex flex-col flex-grow">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <h3
                          className="text-lg sm:text-xl font-bold"
                          style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
                        >
                          {project.title}
                        </h3>
                        <button
                          onClick={() => toggleFlip(index)}
                          className="p-2 rounded-lg -mr-1 -mt-1 transition-colors"
                          style={{
                            color: isDark ? "#94a3b8" : "#64748b",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)";
                            e.currentTarget.style.color = isDark ? "#f1f5f9" : "#1a202c";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                            e.currentTarget.style.color = isDark ? "#94a3b8" : "#64748b";
                          }}
                        >
                          <FiX className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Description */}
                      <p
                        className="text-sm leading-relaxed flex-grow overflow-auto"
                        style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
                      >
                        {project.description}
                      </p>

                      {/* Full Tech Stack */}
                      <div className="mt-4 pt-4 border-t" style={{ borderColor: isDark ? "#374151" : "#e5e7eb" }}>
                        <p
                          className="text-xs font-medium mb-2"
                          style={{ color: isDark ? "#64748b" : "#94a3b8" }}
                        >
                          TECH STACK
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech?.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] sm:text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1"
                              style={{
                                backgroundColor: isDark ? "rgba(20, 184, 166, 0.15)" : "rgba(13, 148, 136, 0.1)",
                                color: isDark ? "#14b8a6" : "#0d9488",
                              }}
                            >
                              <span 
                                className="w-1.5 h-1.5 rounded-full" 
                                style={{ backgroundColor: getTechColor(tech) }}
                              />
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}