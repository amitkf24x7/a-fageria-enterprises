import {
  Zap,
  Wrench,
  Building2,
  ShieldCheck,
  Cable,
  Settings
} from "lucide-react";

const services = [
  {
    icon: <Zap />,
    title: "Electrical Installation",
    description: "Electrical wiring, distribution systems, panels and infrastructure installations."
  },
  {
    icon: <Wrench />,
    title: "Maintenance & Repairs",
    description: "Scheduled maintenance, fault identification and electrical repair services."
  },
  {
    icon: <Building2 />,
    title: "Facility Management",
    description: "Electrical operations and maintenance for residential and corporate properties."
  },
  {
    icon: <ShieldCheck />,
    title: "Electrical Safety Audits",
    description: "Electrical inspections, safety assessments and compliance documentation."
  },
  {
    icon: <Cable />,
    title: "Power Distribution",
    description: "Distribution panels, cabling, load management and electrical infrastructure."
  },
  {
    icon: <Settings />,
    title: "Equipment Maintenance",
    description: "Maintenance of generators, electrical panels and related equipment."
  }
];

const Services = () => {
  return (
    <main>
      <section className="page-banner">
        <span className="eyebrow">WHAT WE OFFER</span>
        <h1>Our Electrical Services</h1>
        <p>Professional solutions for every electrical requirement.</p>
      </section>

      <section className="section">
        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Services;