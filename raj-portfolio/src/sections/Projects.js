import React from "react";
// import "./Projects.css";

const Projects = () => {
  const projects = [
    { title: "Project One", desc: "Cool project", img: "/assets/project1.png" },
    { title: "Project Two", desc: "Another one", img: "/assets/project2.png" },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <img src={p.img} alt={p.title} />
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
