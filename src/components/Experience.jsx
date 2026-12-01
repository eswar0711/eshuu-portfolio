import "./Experience.css";
import { motion } from "framer-motion";

function Experience() {
  return (
    <section id="experience" className="experience">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        💼 Experience
      </motion.h2>

      <div className="experience-container">
        <motion.div
          className="experience-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ y: -8 }}
        >
          <h3>📱 Flutter Developer Intern </h3>

          <h4>Anarav Technologies</h4>

          <p>
            Successfully completed a Flutter Developer Internship where I worked
            on building responsive mobile applications using Flutter and Dart,
            and improved my mobile development skills.
          </p>

          <ul>
            <li>Developed responsive mobile pages using Flutter and Dart.</li>
            <li>Worked with Firebase to build backend services.</li>
            <li>Improved app performance and user experience.</li>
            <li>Collaborated on real-world mobile development projects.</li>
          </ul>

          <div className="experience-tags">
            <span>Feb 2026</span>
            <span>Apr 2026</span>
            <span>Mobile Development</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
