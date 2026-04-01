"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{
        backgroundColor: isDark ? "rgba(10, 15, 26, 0.95)" : "rgba(250, 250, 250, 0.95)",
        borderBottom: `1px solid ${isDark ? "#1f2937" : "#e2e8f0"}`,
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.a
            href="#"
            className={`text-xl font-bold ${isDark ? 'gradient-text-dark' : 'gradient-text-light'}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            &lt;MERN/&gt;
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-sm font-medium transition-colors relative"
                style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
                whileHover={{ 
                  color: isDark ? "#14b8a6" : "#0d9488",
                  y: -2 
                }}
                whileTap={{ scale: 0.95 }}
              >
                {link.name}
              </motion.a>
            ))}
            
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl relative overflow-hidden"
              style={{
                background: isDark 
                  ? "linear-gradient(135deg, rgba(20, 184, 166, 0.2), rgba(251, 146, 60, 0.2))"
                  : "linear-gradient(135deg, rgba(13, 148, 136, 0.1), rgba(249, 115, 22, 0.1))",
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle theme"
            >
              <motion.div
                initial={false}
                animate={{ rotate: isDark ? 0 : 180 }}
                transition={{ duration: 0.5 }}
              >
                {isDark ? (
                  <FiSun size={20} style={{ color: "#fb923c" }} />
                ) : (
                  <FiMoon size={20} style={{ color: "#0d9488" }} />
                )}
              </motion.div>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-xl"
              style={{
                background: isDark 
                  ? "linear-gradient(135deg, rgba(20, 184, 166, 0.2), rgba(251, 146, 60, 0.2))"
                  : "linear-gradient(135deg, rgba(13, 148, 136, 0.1), rgba(249, 115, 22, 0.1))",
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <FiSun size={18} style={{ color: "#fb923c" }} />
              ) : (
                <FiMoon size={18} style={{ color: "#0d9488" }} />
              )}
            </motion.button>
            
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2"
              style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{
              backgroundColor: isDark ? "rgba(10, 15, 26, 0.98)" : "rgba(250, 250, 250, 0.98)",
            }}
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="block py-2 text-base font-medium"
                  style={{ color: isDark ? "#94a3b8" : "#4a5568" }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}