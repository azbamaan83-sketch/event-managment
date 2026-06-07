import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            🚀 Smart Event Management Platform
          </span>

          <h1>
            Create Amazing Events With
            <span> EventHub</span>
          </h1>

          <p>
            Simplify event planning, scheduling, attendee
            management, and venue coordination. Build memorable
            experiences for conferences, weddings, workshops,
            and corporate events.
          </p>

          <div className="hero-buttons">
            <Link to="/events">
              <button className="btn-primary">
                Explore Events
              </button>
            </Link>

            <Link to="/create-event">
              <button className="btn-secondary">
                Create Event
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-card">
          <h2>500+</h2>
          <p>Events Managed</p>
        </div>

        <div className="stat-card">
          <h2>10K+</h2>
          <p>Happy Attendees</p>
        </div>

        <div className="stat-card">
          <h2>150+</h2>
          <p>Corporate Clients</p>
        </div>

        <div className="stat-card">
          <h2>99%</h2>
          <p>Success Rate</p>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="features-container">

          <h2 className="features-title">
            Why Choose EventHub?
          </h2>

          <p className="features-subtitle">
            Everything you need to manage events professionally.
          </p>

          <div className="feature-grid">

            <div className="feature-card">
              <div className="icon">🎉</div>
              <h3>Easy Event Creation</h3>
              <p>
                Create and manage events effortlessly with a
                user-friendly interface.
              </p>
            </div>

            <div className="feature-card">
              <div className="icon">📅</div>
              <h3>Smart Scheduling</h3>
              <p>
                Schedule and organize events with intelligent
                planning tools.
              </p>
            </div>

            <div className="feature-card">
              <div className="icon">👥</div>
              <h3>Attendee Management</h3>
              <p>
                Track registrations and attendee engagement
                easily.
              </p>
            </div>

            <div className="feature-card">
              <div className="icon">📍</div>
              <h3>Venue Coordination</h3>
              <p>
                Manage locations, venues and logistics from
                one platform.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready To Create Your Next Event?</h2>
        <p>
          Start planning today and deliver unforgettable
          experiences.
        </p>

        <Link to="/create-event">
          <button className="cta-btn">
            Get Started 🚀
          </button>
        </Link>
      </section>

    </div>
  );
}

export default Home;