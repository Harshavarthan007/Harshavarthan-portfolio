import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import "./contact.css";

function Contact() {
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_iok6x4x", "template_dqczwcs", e.target, {
        publicKey: "BkokpZDtEv-erpyNs",
      })
      .then(
        (result) => {
          console.log("Email sent successfully:", result.text);
          alert("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          alert("Failed to send message. Please try again later.");
        },
      );
  };

  return (
    <section id="contact" className="section contact">
      <div className="section-title">
        <h2>Contact Me</h2>
        <span></span>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's work together</h3>

          <p>
            I'm currently looking for opportunities as a Frontend Developer or
            Full Stack Developer. Feel free to contact me.
          </p>

          <div className="contact-item">
            <div className="contact-icon">
              <FiMail />
            </div>

            <div>
              <span>Email</span>
              <a href="mailto:harshavarthan4567@gmail.com">
                harshavarthan4567@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <FiPhone />
            </div>

            <div>
              <span>Phone</span>
              <p>+91 6374182376</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <FiMapPin />
            </div>

            <div>
              <span>Location</span>
              <p>Bangalore, Karnataka, India</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={sendEmail}>
          <div className="form-row">
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
            />
          </div>

          <input type="text" name="subject" placeholder="Subject" required />

          <textarea
            name="message"
            rows="7"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
            <FiSend />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
