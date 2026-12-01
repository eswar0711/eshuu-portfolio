import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-left"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <p className="hero-tag">👋 Hello, I'm</p>

        <h1>TALAMANCHI ESWAR</h1>

        <h2>
          <Typewriter
            words={[
              "Computer Science Engineering Student",
              "Flutter Developer",
              "Mobile App Developer",
              "Software Developer",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={40}
            delaySpeed={2000}
          />
        </h2>

        <p className="hero-description">
          Passionate Software Developer with an interest in mobile and web
          technologies. I love turning ideas into functional applications,
          exploring innovative solutions, and continuously improving my coding
          skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/Anjali123386"
            target="_blank"
            rel="noreferrer"
            title="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/thulluru-divyanjali-27407b37a"
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:eswartalamanchi@gmail.com" title="Email">
            <FaEnvelope />
          </a>

          <a href="tel:+919492024487" title="Phone">
            <FaPhoneAlt />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
