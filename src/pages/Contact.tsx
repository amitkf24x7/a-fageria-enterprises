import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: ""
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: ""
    });
  };

  return (
    <main>
      <section className="page-banner">
        <span className="eyebrow">CONTACT US</span>
        <h1>Let's Discuss Your Project</h1>
        <p>Tell us about your electrical service requirements.</p>
      </section>

      <section className="section contact-layout">
        <div className="contact-details">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>We Are Ready To Help</h2>

          <p>
            Contact our team for electrical installations,
            maintenance contracts and infrastructure projects.
          </p>

          <div className="contact-item">
            <Phone />
            <div>
              <strong>Phone</strong>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>

          <div className="contact-item">
            <Mail />
            <div>
              <strong>Email</strong>
              <p>info@voltex.com</p>
            </div>
          </div>

          <div className="contact-item">
            <MapPin />
            <div>
              <strong>Location</strong>
              <p>India</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Request a Quote</h2>

          {submitted && (
            <div className="success-message" role="status">
              Thank you! Your request has been received in this demo.
            </div>
          )}

          <div className="form-grid">
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              name="company"
              placeholder="Company / Society Name"
              value={form.company}
              onChange={handleChange}
            />
          </div>

          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
          >
            <option value="">Select Service</option>
            <option>Electrical Installation</option>
            <option>Electrical Maintenance</option>
            <option>Facility Management</option>
            <option>Safety Audit</option>
            <option>Other</option>
          </select>

          <textarea
            name="message"
            placeholder="Describe your requirements..."
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
          />

          <button className="btn-primary" type="submit">
            Submit Request <Send size={17} />
          </button>
        </form>
      </section>
    </main>
  );
};

export default Contact;