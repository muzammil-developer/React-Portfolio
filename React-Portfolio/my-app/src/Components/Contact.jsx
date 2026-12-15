import Heading from "./Heading";
import Button from "./Button";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-content">
        <Heading title="Contact Me" />

        <p className="contact-description">
          Have a project or opportunity? Let's connect!
        </p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="text" placeholder="Subject" required />

          <textarea placeholder="Your Message" rows="5" required></textarea>

          <Button text="Send Message" variant="primary" />
        </form>
      </div>
    </section>
  );
}

export default Contact;
