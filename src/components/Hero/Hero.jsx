import { motion } from "framer-motion";
import { useEffect } from "react";
import useTypingEffect from "../../hooks/useTypingEffect";
import profile from "../../assets/images/profile.png";
import "./Hero.css";

export default function Hero() {
  const name = useTypingEffect("Anjali Jaisinghani", 120);
  const role = useTypingEffect("Full Stack Developer", 100);

  useEffect(() => {
    document.querySelectorAll(".particle").forEach((p) => {
      p.style.left = `${Math.random() * 100}%`;
      p.style.top = `${Math.random() * 100}%`;
      p.style.animationDelay = `${Math.random() * 10}s`;
      p.style.animationDuration = `${8 + Math.random() * 6}s`;
    });
  }, []);

  return (
    <section id="home" className="hero split-hero">
      <div className="hero-bg" />

      {/* Floating particles */}
      <div className="particles">
        {[...Array(12)].map((_, i) => (
          <span key={i} className="particle" />
        ))}
      </div>

      <motion.div
        className="hero-container"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        {/* LEFT CONTENT */}
        <div className="hero-left">
          <p className="hero-greeting">Hi, I’m</p>

          <h1 className="hero-name gradient-text">
            {name}
            <span className="cursor">|</span>
          </h1>

          <h2 className="hero-role glow-text">{role}</h2>

          <p className="hero-tagline">
            Turning ideas into scalable, real-world web solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn secondary">Contact Me</a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="hero-right"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="profile-ring">
            <img src={profile} alt="Anjali Jaisinghani" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
