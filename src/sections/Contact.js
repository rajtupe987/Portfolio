import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../styles/animations";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={fadeInUp}>Contact Me</motion.h2>
        <motion.form variants={staggerContainer}>
          <motion.input
            type="text"
            placeholder="Your Name"
            required
            variants={fadeInUp}
            whileFocus={{ scale: 1.02, borderColor: "#38bdf8" }}
          />
          <motion.input
            type="email"
            placeholder="Your Email"
            required
            variants={fadeInUp}
            whileFocus={{ scale: 1.02, borderColor: "#38bdf8" }}
          />
          <motion.textarea
            placeholder="Your Message"
            required
            variants={fadeInUp}
            whileFocus={{ scale: 1.02, borderColor: "#38bdf8" }}
          />
          <motion.button
            type="submit"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send
          </motion.button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default Contact;
