import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Building2
} from "lucide-react";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <div className="hero-tag">
          <Zap size={15} />
          ELECTRICAL ENGINEERING & FACILITY SOLUTIONS
        </div>

        <h1>
          Powering Your
          <span> World With</span>
          <span className="highlight"> Reliable Energy.</span>
        </h1>

        <p>
          Comprehensive electrical installation,
          maintenance and engineering solutions for
          residential societies, corporate buildings
          and commercial infrastructure.
        </p>

        <div className="hero-actions">
          <Link to="/contact" className="btn-primary">
            Request a Consultation
            <ArrowRight size={18} />
          </Link>

          <Link to="/services" className="btn-outline">
            Explore Services
          </Link>
        </div>

        <div className="hero-trust">
          <div>
            <ShieldCheck />
            <span>Safety First</span>
          </div>

          <div>
            <Zap />
            <span>Reliable Solutions</span>
          </div>

          <div>
            <Building2 />
            <span>Enterprise Expertise</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;