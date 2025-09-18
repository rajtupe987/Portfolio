import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../styles/animations";
import { FaHtml5, FaCss3Alt, FaReact, FaJs, FaNode } from "react-icons/fa";
import "./Stack.css";

const Stack = () => {
  const tech = [
    { icon: <FaHtml5 />, name: "HTML" },
    { icon: <FaCss3Alt />, name: "CSS" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <FaReact />, name: "React.js" },
    { icon: <FaNode />, name: "Next.js" },
  ];

  return (
    <section id="stack" className="stack">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={fadeInUp}>My Tech Stack</motion.h2>
        <div className="stack-grid">
          {tech.map((t, i) => (
            <motion.div
              key={i}
              className="stack-card"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              {t.icon}
              <p>{t.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Stack;
