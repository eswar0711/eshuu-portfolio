import "./Projects.css";
function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="project-container">
        <div className="project-card">
          <h3>🌐 Portfolio Website</h3>

          <p>
            A modern responsive portfolio developed using React to showcase my
            skills, projects, certifications and contact information.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>
        </div>

        <div className="project-card">
          <h3>🍔 Web Application for Online Food Store Management</h3>

          <p>
            A web application designed to manage an online food store, allowing
            users to browse food items and manage food-related operations
            through a convenient interface.
          </p>

          <div className="tech-stack">
            <span>Web Development</span>
            <span>Frontend</span>
            <span>Food Management</span>
          </div>
        </div>

        <div className="project-card">
          <h3>💧 Water Pollution Awareness and Management</h3>

          <p>
            A community service project focused on understanding water
            pollution, its causes, effects on the environment and public health,
            and creating awareness about the importance of clean water and
            pollution prevention.
          </p>

          <div className="tech-stack">
            <span>Community Service</span>
            <span>Environmental Awareness</span>
            <span>Water Pollution</span>
          </div>
        </div>

        <div className="project-card">
          <div className="project-card">
            <h3>
              🤖 AI-Powered Alumni–Student Networking and Mentorship Platform
            </h3>

            <p>
              A platform designed to connect students with alumni for
              mentorship, career guidance, networking, and professional
              development.
            </p>

            <div className="tech-stack">
              <span>AI/ML</span>
              <span>Web Development</span>
              <span>Networking</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
