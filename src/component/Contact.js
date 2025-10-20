import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! (Demo only 💬)");
  };

  return (
    <div className="page contact">
      <div className="contact-container">
        <h1>Contact Me</h1>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="send-btn">
            Send Message
          </button>
        </form>

        <div className="contact-info">
          <div>
            <h3>Email Me:</h3>
            <p>dreadlord08x@gmail.com</p>
          </div>
          <div>
            <h3>Call Me:</h3>
            <p>+63 995 625 1714</p>
          </div>
          <div>
            <h3>Address:</h3>
            <p>
              034-E Olivar Street, Poblacion,<br />
              Danao City Cebu, Central Visayas,<br />
              Philippines
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
