import "./Certifications.css";
import { motion } from "framer-motion";

const certifications = [
  {
    title: "🎓 NPTEL Certification",
    description:
      "Successfully completed an NPTEL course to strengthen technical knowledge.",
    tags: ["NPTEL", "Certified"],
  },
  {
    title: "🏢 Industrial Visit - BICS Global",
    description:
      "Participated in an industrial visit to BICS Global to gain exposure to industry practices and technologies.",
    tags: ["Industrial Visit", "BICS Global"],
  },
  {
  title: "🏆 My Bharat Certificate of Recognition",
  description:
    "Recognized for successfully registering on My Bharat and taking a stride towards Viksit Bharat.",
  tags: ["My Bharat", "Youth Affairs and Sports", "Recognition"],
  },
{
  title: "🤝 Conflict Resolution in Leadership and Talent Management",
  description:
    "Completed a Udemy course on conflict resolution, leadership, and talent management, covering strategies for handling conflicts and improving teamwork.",
  tags: ["Leadership", "Conflict Resolution", "Udemy"],
  },
{
  title: "🤖 Google AI Essentials",
  description:
    "Successfully completed Google AI Essentials, an online non-credit course authorized by Google and offered through Coursera.",
  tags: ["Google", "Artificial Intelligence", "Coursera"],
},
];

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        📜 Certifications
      </motion.h2>

      <div className="certification-container">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            className="certification-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <h3>{cert.title}</h3>

            <p>{cert.description}</p>

            <div className="certificate-tags">
              {cert.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
