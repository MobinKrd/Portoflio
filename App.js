import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaMobileAlt,
  FaPaintBrush,
  FaGithub,
  FaWhatsapp,
  FaPhoneAlt,
  FaInstagram,
  FaBriefcase,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { SiCplusplus } from "react-icons/si";
import "./App.css";

function App() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const projects = [
    {
      name: "Cyber Guard",
      desc: "A professional website for digital security and account recovery with a modern design.",
      link: "https://cyberguardkrd.com/",
      git: "https://github.com/MobinKrd/cyber-guard-website",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      name: "Balsam Restaurant",
      desc: "A business website for a restaurant, showcasing services and menus to customers.",
      link: "https://balsam-rest.cc/",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      name: "Zakho & Delal",
      desc: "A cultural and tourism project introducing the beauty and heritage of Zakho city.",
      link: "https://zakahodalal.netlify.app/",
      tech: ["HTML", "CSS", "JavaScript"],
    },
  ];

  return (
    <div className="portfolio-modern">
      {/* Background Animated Glow */}
      <div className="glow-circle top-left"></div>
      <div className="glow-circle bottom-right"></div>

      <nav className="navbar">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="logo"
        >
          MOBIN<span>.</span>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div className="profile-wrapper" variants={fadeInUp}>
            <div className="profile-glow">
              <img src="/profile.jpg" alt="Mobin" className="profile-img" />
            </div>
          </motion.div>

          <motion.h1 variants={fadeInUp}>
            Hi, I'm a <span className="text-gradient">Web Developer</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="hero-desc">
            I'm a Web Developer based in Zakho. My focus is on building fast,
            secure, and modern digital experiences.
          </motion.p>
          <motion.div variants={fadeInUp} className="hero-btn-container">
            <a href="#projects" className="btn-glow">
              View My Work <i className="fas fa-arrow-down"></i>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-container">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="section-title"
        >
          My Skills
        </motion.h2>
        <motion.div
          className="skills-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {[
            { icon: <FaHtml5 color="#E34F26" />, name: "HTML & CSS" },
            { icon: <FaJs color="#F7DF1E" />, name: "JavaScript" },
            { icon: <FaReact color="#61DAFB" />, name: "React" },
            { icon: <SiCplusplus color="#00599C" />, name: "C++" },
            { icon: <FaMobileAlt color="#fff" />, name: "Responsive Design" },
            { icon: <FaPaintBrush color="#00ff88" />, name: "UI/UX Design" },
          ].map((skill, index) => (
            <motion.div
              key={index}
              className="skill-badge"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <span className="skill-icon">{skill.icon}</span> {skill.name}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-container">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="section-title"
        >
          Recent Projects
        </motion.h2>
        <motion.div
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {projects.map((p, i) => (
            <motion.div
              className="project-card"
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="project-content">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="tech-stack">
                  {p.tech.map((t, idx) => (
                    <span key={idx}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="project-actions">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-visit"
                >
                  Visit Site <FaExternalLinkAlt />
                </a>
                {p.git && (
                  <a
                    href={p.git}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-github"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-container">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="section-title"
        >
          Contact Me
        </motion.h2>
        <motion.div
          className="contact-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.a
            href="https://wa.me/9647508582946"
            target="_blank"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            className="contact-card whatsapp"
          >
            <FaWhatsapp size={24} /> WhatsApp
          </motion.a>
          <motion.a
            href="tel:+9647508582946"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            className="contact-card call"
          >
            <FaPhoneAlt size={22} /> Call Me
          </motion.a>
          <motion.a
            href="https://www.instagram.com/mob.tech1"
            target="_blank"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            className="contact-card instagram"
          >
            <FaInstagram size={24} /> Instagram
          </motion.a>
          <motion.a
            href="#"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            className="contact-card upwork"
          >
            <FaBriefcase size={22} /> Upwork
          </motion.a>
        </motion.div>
      </section>

      <footer>
        <p>All rights reserved - Mobin © 2026</p>
      </footer>
    </div>
  );
}

export default App;
