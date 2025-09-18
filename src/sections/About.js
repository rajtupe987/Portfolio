import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../styles/animations";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={fadeInUp}>About Me</motion.h2>
        <motion.p variants={fadeInUp}>
          Hi, I'm <strong>Raj</strong> — a web developer who turns ideas into fast,
          interactive, and seamless web experiences.
        </motion.p>
        <motion.p variants={fadeInUp}>
          My web development journey began with a strong foundation in design...
        </motion.p>
        <motion.p variants={fadeInUp}>
          My tech stack is centered around <strong>Next.js</strong> and{" "}
          <strong>React.js</strong> with animations using{" "}
          <strong>Framer Motion</strong>.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default About;
