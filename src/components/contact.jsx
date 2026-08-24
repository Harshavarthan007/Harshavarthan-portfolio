import { useState } from "react";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import "./contact.css";

function Contact() {
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_iok6x4x", "template_dqczwcs", e.target, {
        publicKey: "BkokpZDtEv-erpyNs",
      })
      .then(
        (result) => {
          console.log("Email sent successfully:", result.text);

          setStatus("success");
          e.target.reset();

          setTimeout(() => {
            setStatus("");
          }, 4000);
        },
        (error) => {
          console.error("EmailJS Error:", error);

          setStatus("error");

          setTimeout(() => {
            setStatus("");
          }, 4000);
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
        {/* Contact Information */}
        <div className="contact-info">
          <h3>Let's work together</h3>

          <p>
            I'm currently looking for opportunities as a Frontend Developer or
            Full Stack Developer. Feel free to contact me.
          </p>

          {/* Email */}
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

          {/* Phone */}
          <div className="contact-item">
            <div className="contact-icon">
              <FiPhone />
            </div>

            <div>
              <span>Phone</span>
              <p>+91 6374182376</p>
            </div>
          </div>

          {/* Location */}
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

        {/* Contact Form */}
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

          {/* Success Message */}
          {status === "success" && (
            <div className="form-message success-message">
              ✓ Message sent successfully!
            </div>
          )}

          {/* Error Message */}
          {status === "error" && (
            <div className="form-message error-message">
              ✕ Failed to send message. Please try again.
            </div>
          )}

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
