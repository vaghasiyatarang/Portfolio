"use client";

import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiDownload } from "react-icons/fi";

export default function Hero() {
  const { isDark } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-16 relative overflow-hidden"
      style={{ backgroundColor: isDark ? "#0a0f1a" : "#fafafa" }}
    >
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-48 h-48 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-20"
          style={{ background: `linear-gradient(135deg, ${isDark ? "#14b8a6" : "#0d9488"}, transparent)` }}
        />
        <div 
          className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-48 h-48 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-20"
          style={{ background: `linear-gradient(135deg, ${isDark ? "#fb923c" : "#f97316"}, transparent)` }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto relative z-10"
      >
        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className={`text-base sm:text-lg md:text-xl font-medium mb-3 sm:mb-4 ${isDark ? 'gradient-text-dark' : 'gradient-text-light'}`}
        >
          Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4"
          style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
        >
          Vaghasiya Tarang
        </motion.h1>

        {/* Title */}
        <motion.div
          variants={itemVariants}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium mb-4 sm:mb-6"
          style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
        >
          <span>MERN Stack Developer</span>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed px-2 sm:px-0"
          style={{ color: isDark ? "#94a3b8" : "#718096" }}
        >
          I build exceptional digital experiences with React, Node.js, Express, and MongoDB. 
          Passionate about creating scalable web applications that solve real-world problems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center flex-wrap mb-10 sm:mb-12"
        >
          <motion.a
            href="#projects"
            className="btn-primary-gradient px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-base font-semibold text-white shadow-lg flex items-center justify-center gap-2 group"
            whileHover={{ scale: 1.03, boxShadow: "0 20px 40px -15px rgba(20, 184, 166, 0.4)" }}
            whileTap={{ scale: 0.97 }}
          >
            <span>View My Work</span>
            <motion.span
              className="inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>
          <motion.a
            href="/Tarang_MERN_4Y_Resume.pdf"
            download
            className="btn-outline-gradient px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-base font-semibold flex items-center justify-center gap-2"
            style={{
              color: isDark ? "#fb923c" : "#f97316",
            }}
            whileHover={{ 
              scale: 1.03,
              backgroundColor: isDark ? "rgba(251, 146, 60, 0.1)" : "rgba(249, 115, 22, 0.05)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            <FiDownload className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            <span>Download Resume</span>
          </motion.a>
          <motion.a
            href="#contact"
            className="btn-outline-gradient px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-base font-semibold flex items-center justify-center gap-2"
            style={{
              color: isDark ? "#14b8a6" : "#0d9488",
            }}
            whileHover={{ 
              scale: 1.03,
              backgroundColor: isDark ? "rgba(20, 184, 166, 0.1)" : "rgba(13, 148, 136, 0.05)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Get In Touch</span>
            <FiMail className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4 sm:gap-6"
        >
          {[
            { icon: FiGithub, href: "https://github.com/vaghasiyatarang", label: "GitHub" },
            { icon: FiLinkedin, href: "https://www.linkedin.com/in/tarang-vaghasiya-2537b4234", label: "LinkedIn" },
            { icon: FiMail, href: "mailto:vaghasiyatarang@email.com", label: "Email" },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 sm:p-3 rounded-lg sm:rounded-xl"
              style={{
                backgroundColor: isDark ? "#111827" : "#f0f4f8",
                color: isDark ? "#94a3b8" : "#4a5568",
              }}
              whileHover={{
                scale: 1.1,
                color: isDark ? "#14b8a6" : "#0d9488",
                backgroundColor: isDark ? "#1f2937" : "#e2e8f0",
              }}
              whileTap={{ scale: 0.9 }}
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 sm:bottom-8"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ color: isDark ? "#14b8a6" : "#0d9488" }}
        >
          <FiArrowDown className="w-6 h-6 sm:w-7 sm:h-7" />
        </motion.a>
      </motion.div>
    </section>
  );
}