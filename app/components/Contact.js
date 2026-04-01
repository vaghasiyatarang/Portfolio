"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { FiMail, FiGithub, FiLinkedin, FiMapPin, FiPhone, FiTwitter, FiInstagram } from "react-icons/fi";
import { FaSkype } from "react-icons/fa";
import { PiSkypeLogoLight } from "react-icons/pi";

export default function Contact() {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    { icon: FiMail, label: "Email", value: "vaghasiyatarang@email.com", href: "mailto:vaghasiyatarang@email.com" },
    { icon: FiMapPin, label: "Location", value: "Ahmedabad, India", href: null },
    { icon: FiPhone, label: "Phone", value: "+91 98259 45732", href: "tel:+919825945732" },
  ];

  const socialLinks = [
    { icon: FiGithub, label: "GitHub", href: "https://github.com/vaghasiyatarang", username: "@vaghasiyatarang" },
    { icon: FiLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/tarang-vaghasiya-2537b4234", username: "/in/tarang-vaghasiya" },
    // { icon: PiSkypeLogoLight, label: "Skype", href: "skype:yourusername?chat", username: "@yourusername" },
    { icon: FiInstagram, label: "Instagram", href: "https://www.instagram.com/vaghasiya_tarang", username: "@vaghasiyatarang" },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: isDark ? "#0a0f1a" : "#fafafa" }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <motion.span
            className={`inline-block text-sm font-semibold tracking-wider uppercase mb-4 ${isDark ? 'gradient-text-dark' : 'gradient-text-light'}`}
          >
            Contact
          </motion.span>
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4"
            style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
          >
            Get In Touch
          </h2>
          <p
            className="text-sm md:text-lg max-w-2xl mx-auto"
            style={{ color: isDark ? "#94a3b8" : "#718096" }}
          >
            I'm always open to new opportunities and collaborations. Feel free to reach out through any of the channels below!
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid sm:grid-cols-3 gap-4 mb-10"
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              className="p-5 sm:p-6 rounded-2xl text-center"
              style={{
                backgroundColor: isDark ? "#111827" : "#ffffff",
                boxShadow: isDark
                  ? "0 10px 30px -10px rgba(0, 0, 0, 0.4)"
                  : "0 10px 30px -10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div
                className="p-3 rounded-xl inline-flex mb-4"
                style={{ 
                  background: `linear-gradient(135deg, ${
                    isDark ? "rgba(20, 184, 166, 0.15)" : "rgba(13, 148, 136, 0.1)"
                  }, ${
                    isDark ? "rgba(251, 146, 60, 0.15)" : "rgba(249, 115, 22, 0.1)"
                  })` 
                }}
              >
                <info.icon className="w-6 h-6" style={{ color: isDark ? "#14b8a6" : "#0d9488" }} />
              </div>
              <p
                className="text-sm mb-1"
                style={{ color: isDark ? "#94a3b8" : "#718096" }}
              >
                {info.label}
              </p>
              {info.href ? (
                <a
                  href={info.href}
                  className="font-medium hover:underline text-sm sm:text-base"
                  style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
                >
                  {info.value}
                </a>
              ) : (
                <p
                  className="font-medium text-sm sm:text-base"
                  style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
                >
                  {info.value}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Social Links Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-2xl p-6 sm:p-8"
          style={{
            backgroundColor: isDark ? "#111827" : "#ffffff",
            boxShadow: isDark
              ? "0 10px 30px -10px rgba(0, 0, 0, 0.4)"
              : "0 10px 30px -10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3
            className="text-lg sm:text-xl font-semibold mb-6 text-center"
            style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
          >
            Connect With Me
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="p-4 rounded-xl flex flex-col items-center gap-2 group"
                style={{
                  backgroundColor: isDark ? "#1f2937" : "#f0f4f8",
                }}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: isDark ? "#374151" : "#e2e8f0",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon 
                  className="w-6 h-6 transition-colors" 
                  style={{ color: isDark ? "#94a3b8" : "#718096" }}
                />
                <span
                  className="font-medium text-sm"
                  style={{ color: isDark ? "#f1f5f9" : "#1a202c" }}
                >
                  {social.label}
                </span>
                <span
                  className="text-xs"
                  style={{ color: isDark ? "#64748b" : "#94a3b8" }}
                >
                  {social.username}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12 md:mt-16 pt-6 md:pt-8 border-t text-sm"
          style={{ borderColor: isDark ? "#1f2937" : "#e2e8f0" }}
        >
          <p style={{ color: isDark ? "#64748b" : "#94a3b8" }}>
            © {new Date().getFullYear()} Built with{" "}
            <span className={isDark ? 'gradient-text-dark' : 'gradient-text-light'}>
              ♥
            </span>{" "}
            using Next.js & React
          </p>
        </motion.div>
      </div>
    </section>
  );
}