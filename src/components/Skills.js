export default function Skills() {
  const skills = [
    { name: "React", rating: 4.5 },
    { name: "Node.js", rating: 4 },
    { name: "Express", rating: 4 },
    { name: "MongoDB", rating: 4 },
    { name: "Redux", rating: 4 },
    { name: "React Native", rating: 4.5 },
    { name: "JavaScript (ES6+)", rating: 4.5 },
    { name: "TypeScript", rating: 3.5 },
    { name: "NextJS", rating: 3.5 },
    { name: "MySQL", rating: 3.5 },
    { name: "Java", rating: 3 },
    { name: "HTML5", rating: 4.5 },
    { name: "CSS3", rating: 4 },
    { name: "REST APIs", rating: 4 },
    { name: "Git & GitHub", rating: 4 },
  ];

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;

    return (
      <>
        {"★".repeat(fullStars)}
        {halfStar && "☆"}
        {"☆".repeat(5 - Math.ceil(rating))}
      </>
    );
  };

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2 className="skills-title">Skills</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <h4>{skill.name}</h4>
              <div className="skill-rating">
                {renderStars(skill.rating)}
                <span className="rating-text"> {skill.rating}/5</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
