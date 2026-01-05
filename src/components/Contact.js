export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Contact Me</h2>
        <p className="contact-subtitle">
          Feel free to reach out for opportunities or collaborations
        </p>

        {/* Contact Info */}
        <div className="contact-info">
          <p>
            📞 <a href="tel:+919876543210">+91 6281480916</a>
          </p>
          <p>
            📧 <a href="mailto:test@gmail.com">rambhaswamynaidu3@gmail.com</a>
          </p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit" className="contact-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
