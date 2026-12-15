import Heading from "./Heading";
import "./Skills.css";

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "Bootstrap", "TypeScript"];

  return (
    <section id="skills" className="skills">
      <div className="skills-content">
        <Heading title="My Skills" />

        <p>Technologies I work with:</p>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
