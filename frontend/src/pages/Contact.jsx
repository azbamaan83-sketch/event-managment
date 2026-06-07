function Contact() {
  return (
    <div className="contact-page">
      <div className="container">

        {/* Hero Section */}
        <div className="contact-hero">
          <h1>Get In Touch With EventHub</h1>
          <p>
            Planning an unforgettable event? Our team is here
            to help you every step of the way.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="contact-grid">

          <div className="contact-card">
            <div className="icon">📧</div>
            <h3>Email Us</h3>
            <p>eventhub@gmail.com</p>
          </div>

          <div className="contact-card">
            <div className="icon">📞</div>
            <h3>Call Us</h3>
            <p>+92 300 1234567</p>
          </div>

          <div className="contact-card">
            <div className="icon">📍</div>
            <h3>Office Address</h3>
            <p>Main Commercial Area, Islamabad, Pakistan</p>
          </div>

          <div className="contact-card">
            <div className="icon">⏰</div>
            <h3>Working Hours</h3>
            <p>
              Monday - Saturday
              <br />
              9:00 AM - 6:00 PM
            </p>
          </div>

        </div>

        {/* About Section */}
        <div className="contact-message">
          <h2>Why Choose EventHub?</h2>

          <p>
            EventHub offers complete event management solutions
            including event planning, venue coordination,
            attendee management, scheduling, and support.
            We help businesses and individuals create
            memorable experiences with ease.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Contact;