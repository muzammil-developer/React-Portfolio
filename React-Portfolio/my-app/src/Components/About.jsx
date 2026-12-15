import Heading from "./Heading";
import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-content">
        <Heading title="About Me" />

        <h2>Who Am I?</h2>

        <p>
          I'm Muzammil Hussain, a passionate Frontend Developer who loves
          creating modern and responsive websites. I enjoy learning new
          technologies and improving my development skills. Currently, I'm
          focusing on React and JavaScript to become a better developer.
        </p>
      </div>
    </section>
  );
}

export default About;
