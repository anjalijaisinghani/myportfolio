import { motion } from "framer-motion";
import "./About.css";
import profileImg from "../../assets/images/profile.png";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-wrapper">
        <motion.div
          className="about-image glass"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img src={profileImg} alt="Profile" />
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>About Me</h2>

          <p>
            I’m a passionate <span>Full Stack Developer</span> who loves building
            clean, interactive, and scalable web applications.
          </p>

          <p>
            I enjoy working with modern technologies, creating smooth user
            experiences, and turning ideas into real-world products.
          </p>

          <div className="about-stats">
            <div>
              <h3>∞</h3>
              <span>Curiosity</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
