import Heading from "./Heading";
import Button from "./Button";
import "./Home.css";

function Home() {
  return (
    <section id="home" className="home">
      <div className="hero-content">
        <h3>Hello, I'm</h3>

        <Heading title="Muzammil Hussain" />

        <h2>Frontend Developer</h2>

        <p>
          I build modern, responsive and user-friendly websites using HTML, CSS,
          JavaScript and React.
        </p>

        <a href="#skills" className="hero-button">
          <Button text="View My Skills" variant="secondary" />
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"
          alt="Muzammil Hussain"
        />
      </div>
    </section>
  );
}

export default Home;
