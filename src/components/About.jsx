import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <p className="about-text">
        Hello! I'm <strong>Talamanchi Eswar</strong>, a Computer Science
        Engineering student passionate about Software Development and Flutter
        App Development. I enjoy building mobile applications, learning new
        technologies, exploring UI/UX design, and solving real-world problems
        through coding. I'm continuously improving my skills to become a
        successful software developer.
      </p>

      <div className="about-details">
        <div className="detail-card">
          <h3>📍 Location</h3>
          <p>Andhra Pradesh, India</p>
        </div>

        <div className="detail-card">
          <h3>📧 Email</h3>
          <p>eswartalamanchi@gmail.com</p>
        </div>

        <div className="detail-card">
          <h3>📱 Phone</h3>
          <p>+91 9492024487</p>
        </div>
      </div>
    </section>
  );
}

export default About;
