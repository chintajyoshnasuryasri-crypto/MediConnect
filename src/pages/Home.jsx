import "./Home.css";
import heroImage from "../assets/hero-doctor.png";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-left">
          <h1>
            Welcome to <br />
            MediConnect 💖
          </h1>

          <p>
            Book appointments easily with top doctors.
            <br />
            Your health, our priority.
          </p>

          <div className="hero-buttons">
            <button className="book-btn">
              📅 Book Appointment
            </button>

            <button className="doctor-btn">
              👨‍⚕️ Find Doctors
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src={heroImage}
            alt="Medical Illustration"
          />
        </div>
      </section>

      {/* SERVICES SECTION */}

      <section className="why-us">
  <h2>Why Choose MediConnect?</h2>

  <div className="why-grid">
    <div className="why-card">
      📅
      <h3>Easy Booking</h3>
      <p>Schedule appointments in minutes.</p>
    </div>

    <div className="why-card">
      👨‍⚕️
      <h3>Expert Doctors</h3>
      <p>Consult experienced specialists.</p>
    </div>

    <div className="why-card">
      🔒
      <h3>Secure Records</h3>
      <p>Your appointment data stays safe.</p>
    </div>

    <div className="why-card">
      ⚡
      <h3>Quick Access</h3>
      <p>Manage bookings anytime, anywhere.</p>
    </div>
  </div>
</section>
<section className="testimonials">
  <h2>What Our Patients Say</h2>

  <div className="testimonial-grid">
    <div className="testimonial-card">
      <p>
        "Booking an appointment was super easy and fast!"
      </p>
      <h4>- Priya S.</h4>
    </div>

    <div className="testimonial-card">
      <p>
        "The doctors were professional and very helpful."
      </p>
      <h4>- Rahul K.</h4>
    </div>

    <div className="testimonial-card">
      <p>
        "Best healthcare booking experience I've had."
      </p>
      <h4>- Sneha R.</h4>
    </div>
  </div>
</section>
<section className="faq">
  <h2>Frequently Asked Questions</h2>

  <div className="faq-container">
    <div className="faq-item">
      <h3>How do I book an appointment?</h3>
      <p>
        Select a doctor, choose a date and time slot,
        then confirm your booking.
      </p>
    </div>

    <div className="faq-item">
      <h3>Can I cancel an appointment?</h3>
      <p>
        Yes, appointments can be cancelled from your
        dashboard.
      </p>
    </div>

    <div className="faq-item">
      <h3>Can I reschedule appointments?</h3>
      <p>
        Yes, you can reschedule available appointments
        anytime.
      </p>
    </div>

    <div className="faq-item">
      <h3>Do I receive booking confirmation?</h3>
      <p>
        Yes, you'll receive a confirmation with booking
        details and a QR code.
      </p>
    </div>
  </div>
</section>
<section className="contact">
  <h2>Contact Us</h2>

  <div className="contact-card">
    <p>📧 support@mediconnect.com</p>
    <p>📞 +91 98765 43210</p>
    <p>📍 Hyderabad, Telangana, India</p>

    <button className="contact-btn">
      Get In Touch
    </button>
  </div>
</section>
    </>
  );
}

export default Home;