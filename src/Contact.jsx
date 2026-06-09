// Contact.jsx
const Contact = () => {
  return (
    <div className="contact-page">
      <div className="page-hd">
        <h1>Customer Support</h1>
        <p>We're here to help you with any issue.</p>
      </div>

      <div className="contact-grid">
        <div className="c-card">
          <div className="c-card-icon">📍</div>
          <h3>Location</h3>
          <div className="c-val">Islamabad, Pakistan</div>
          <div className="c-sub">Main office · Open Mon–Sat</div>
        </div>

        <div className="c-card">
          <div className="c-card-icon">📞</div>
          <h3>Phone</h3>
          <div className="c-val">+92 123 445 677</div>
          <div className="c-sub">Available 9am – 10pm</div>
        </div>

        <div className="c-card">
          <div className="c-card-icon">✉️</div>
          <h3>Email</h3>
          <div className="c-val">support@foodcorner.pk</div>
          <div className="c-sub">Response within 24 hours</div>
        </div>

        <div className="c-card">
          <div className="c-card-icon">⏱️</div>
          <h3>Delivery Hours</h3>
          <div className="c-val">25 min avg</div>
          <div className="c-sub">All days · 11am – 11pm</div>
        </div>

        <div className="c-card c-card-wide">
          <div className="c-card-icon">💬</div>
          <h3>Need Help?</h3>
          <p>
            For order issues, delivery support, or feedback — feel free to
            contact us anytime. Our support team is dedicated to making your
            experience smooth and delicious.
          </p>
          <div className="hours-grid">
            <div className="hour-item">
              <div className="day">Mon – Fri</div>
              <div className="time">9:00 AM – 11:00 PM</div>
            </div>
            <div className="hour-item">
              <div className="day">Sat – Sun</div>
              <div className="time">11:00 AM – 11:00 PM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;