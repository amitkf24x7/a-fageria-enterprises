import { CheckCircle, Target, Eye, ShieldCheck } from "lucide-react";

const About = () => {
  return (
    <main>
      <section className="page-banner">
        <span className="eyebrow">WHO WE ARE</span>
        <h1>About Our Company</h1>
        <p>Engineering dependable solutions for modern infrastructure.</p>
      </section>

      <section className="section about-content-page">
        <div>
          <span className="eyebrow">OUR COMPANY</span>
          <h2>Powering Infrastructure Through Engineering Excellence</h2>
          <p>
            A FAGERIA ENTERPRISES provides professional electrical engineering,
            installation, maintenance and facility management
            services for residential and commercial properties.
          </p>
          <p>
            Our focus is on reliable project execution,
            operational efficiency, quality and electrical safety.
          </p>
        </div>

        <div className="about-values">
          <div>
            <Target />
            <h3>Our Mission</h3>
            <p>Deliver dependable and efficient electrical solutions.</p>
          </div>

          <div>
            <Eye />
            <h3>Our Vision</h3>
            <p>Become a trusted partner for infrastructure services.</p>
          </div>

          <div>
            <ShieldCheck />
            <h3>Our Commitment</h3>
            <p>Maintain quality, safety and professional standards.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;