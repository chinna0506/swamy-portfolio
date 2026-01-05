export default function Projects() {
  const projects = [
    {
      title: "Immunocine",
      description:
        "US-based healthcare mobile application for patient health management, reporting, and doctor/admin dashboards.",
      link: "https://play.google.com/store/apps/details?id=com.immunocine.app",
      type: "React Native | Healthcare App | Web App",
    },
    {
      title: "SkyResponse",
      description:
        "Enterprise web application to streamline alarm response workflows, task management, and reporting.",
      link: "https://central.skyresponse.com/#/login",
      type: "MERN Stack | Web App",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="projects-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.title}>
              <h3 className="project-title">{p.title}</h3>
              <span className="project-type">{p.type}</span>

              <p className="project-desc">{p.description}</p>

              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
