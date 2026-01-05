export default function Skills() {
  const skills = [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Redux",
    "React Native",
    "JavaScript (ES6+)",
    "TypeScript",
    "NextJS",
    "MySQL",
    "Java",
    "HTML5",
    "CSS3",
    "REST APIs",
    "Git & GitHub"
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2 className="skills-title">Skills</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
