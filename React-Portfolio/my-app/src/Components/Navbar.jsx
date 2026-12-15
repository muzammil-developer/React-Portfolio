import "./Navbar.css";
import Heading from "./Heading";

const Navbar = () => {
  return (
    <nav>
      <Heading title="Portfolio" className="logo" />

         <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;