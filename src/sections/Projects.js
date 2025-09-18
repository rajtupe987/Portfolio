import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../styles/animations";
import "./Projects.css";

const Projects = () => {
  const projects = [
    { title: "Project One", desc: "Cool project", img: "/assets/project1.png" },
    { title: "Project Two", desc: "Another one", img: "/assets/project2.png" },
    { title: "Project Three", desc: "Interesting idea", img: "/assets/project3.png" },
    { title: "Project Four", desc: "Another showcase", img: "/assets/project4.png" },
  ];

  return (
    <section id="projects" className="projects">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={fadeInUp}>Projects</motion.h2>
        <div className="project-grid">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              className="project-card"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              <img src={p.img} alt={p.title} />
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
