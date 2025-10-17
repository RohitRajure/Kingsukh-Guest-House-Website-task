import React from "react";
import "../styles/Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section">
      <h2 className="contact-heading">Get in Touch</h2>

      <div className="contact-wrapper">
        {/* Contact Info */}
        <div className="contact-card info-card">
          <h3>Contact Information</h3>
          <div className="info-item">
            <FaMapMarkerAlt className="icon" />
            <p>
              Beside Barshal Water Tank, <br />
              Manpur, Barhanti, <br />
              West Bengal 723156
            </p>
          </div>
          <div className="info-item">
            <FaEnvelope className="icon" />
            <p>kkghosh0099@gmail.com</p>
          </div>
          <div className="info-item">
            <FaPhoneAlt className="icon" />
            <p>+91 9007062180</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-card form-card">
          <h3>Send Us a Message</h3>
          <form>
            <div className="form-group">
              <input type="text" placeholder="First Name" required />
              <input type="text" placeholder="Last Name" required />
            </div>

            <div className="form-group">
              <input type="email" placeholder="Email Address" required />
              <input type="tel" placeholder="Mobile Number" required />
            </div>

            <textarea placeholder="Write your message here..." required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
