// import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Residential Society Electrical Maintenance",
    type: "Residential",
    image: "photo-1486406146926-c627a92ad1ab"
  },
  {
    title: "Corporate Office Electrical Infrastructure",
    type: "Commercial",
    image: "photo-1497366754035-f200968a6e72"
  },
  {
    title: "Industrial Power Distribution",
    type: "Industrial",
    image: "photo-1473341304170-971dccb5ac1e"
  }
];

const Projects = () => {
  return (
    <main>
      <section className="page-banner">
        <span className="eyebrow">OUR WORK</span>
        <h1>Projects & Experience</h1>
        <p>Explore our electrical engineering and infrastructure work.</p>
      </section>

      <section className="section">
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <img
                src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=900&q=80`}
                alt={project.title}
              />

              <div className="project-info">
                <span className="eyebrow">{project.type}</span>
                <h3>{project.title}</h3>
                <ArrowUpRight />
              </div>
            </article>
          ))}
        </div>

        <p className="form-note">
          Replace these sample projects and photographs with actual
          completed company projects before publishing.
        </p>
      </section>
    </main>
  );
};

export default Projects;