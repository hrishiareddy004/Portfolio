import React from "react";

function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact Me</h2>
      <form className="contact-form">
        <input type="text" placeholder="Name" className="input" />
        <input type="email" placeholder="Email" className="input" />
        <textarea placeholder="Your message" className="input"></textarea>
        <button type="submit" className="button">Send</button>
      </form>
    </section>
  );
}

export default Contact;
