import { Link } from "react-router-dom";
import {
  Zap,
  Building2,
  Wrench,
  ShieldCheck,
  ArrowRight,
  CheckCircle,
  Factory,
  Lightbulb
} from "lucide-react";

import Hero from "../components/Hero";

const services = [
  {
    icon: <Zap />,
    title: "Electrical Installation",
    description:
      "Professional electrical installation and infrastructure solutions for residential and commercial buildings."
  },
  {
    icon: <Wrench />,
    title: "Maintenance & Repairs",
    description:
      "Preventive and corrective maintenance to ensure uninterrupted electrical operations."
  },
  {
    icon: <Building2 />,
    title: "Facility Management",
    description:
      "End-to-end electrical facility management for societies, offices and corporate buildings."
  },
  {
    icon: <ShieldCheck />,
    title: "Electrical Safety Audits",
    description:
      "System inspections, electrical safety assessments and maintenance documentation."
  }
];

const industries = [
  "Residential Societies",
  "Corporate Offices",
  "Commercial Buildings",
  "Industrial Facilities"
];

const Home = () => {
  return (
    <>
      <Hero />

      {/* Statistics */}

      <section className="stats-section">
        <div className="stats-grid">

          <div>
            <h2>10+</h2>
            <p>Years of Experience</p>
          </div>

          <div>
            <h2>150+</h2>
            <p>Projects Delivered</p>
          </div>

          <div>
            <h2>80+</h2>
            <p>Happy Clients</p>
          </div>

          <div>
            <h2>24/7</h2>
            <p>Support Availability</p>
          </div>

        </div>
      </section>

      {/* Services */}

      <section className="section">
        <div className="section-heading">

          <span className="eyebrow">
            WHAT WE DO
          </span>

          <h2>
            Complete Electrical
            <span> Engineering Solutions</span>
          </h2>

          <p>
            From electrical installations to long-term
            maintenance, we provide dependable solutions
            for modern infrastructure.
          </p>

        </div>

        <div className="service-grid">

          {services.map((service, index) => (
            <div className="service-card" key={index}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <Link to="/services">
                Learn More <ArrowRight size={16} />
              </Link>

            </div>
          ))}

        </div>
      </section>

      {/* About */}

      <section className="about-section">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1000"
            alt="Electrical power infrastructure"
          />

          <div className="experience-card">
            <Zap size={28} />
            <strong>Reliable</strong>
            <span>Electrical Solutions</span>
          </div>
        </div>

        <div className="about-content">

          <span className="eyebrow">
            ABOUT A FAGERIA ENTERPRISES
          </span>

          <h2>
            Building Reliable
            <span> Electrical Infrastructure</span>
          </h2>

          <p>
            We deliver comprehensive electrical
            engineering and maintenance services
            designed to support modern buildings
            and industrial infrastructure.
          </p>

          <div className="check-list">
            {[
              "Experienced technical professionals",
              "Quality-driven project execution",
              "Preventive maintenance solutions",
              "Customer-focused service delivery"
            ].map((item) => (
              <div key={item}>
                <CheckCircle size={18} />
                {item}
              </div>
            ))}
          </div>

          <Link to="/about" className="btn-primary">
            Discover Our Company
            <ArrowRight size={17} />
          </Link>

        </div>
      </section>

      {/* Industries */}

      <section className="section industries-section">

        <div className="section-heading">
          <span className="eyebrow">
            INDUSTRIES WE SERVE
          </span>

          <h2>
            Solutions Across
            <span> Every Infrastructure</span>
          </h2>
        </div>

        <div className="industry-grid">

          {industries.map((industry, index) => {
            const icons = [
              <Building2 />,
              <Factory />,
              <Lightbulb />,
              <Zap />
            ];

            return (
              <div className="industry-card" key={industry}>
                {icons[index]}
                <h3>{industry}</h3>
                <ArrowRight />
              </div>
            );
          })}

        </div>
      </section>

      {/* CTA */}

      <section className="cta-section">

        <div>
          <span className="eyebrow">
            LET'S WORK TOGETHER
          </span>

          <h2>
            Need Reliable Electrical
            Services for Your Property?
          </h2>

          <p>
            Let's discuss your requirements and
            find the right solution for your building.
          </p>
        </div>

        <Link to="/contact" className="btn-primary">
          Get a Free Consultation
          <ArrowRight />
        </Link>

      </section>
    </>
  );
};

export default Home;