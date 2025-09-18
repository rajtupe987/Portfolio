import React from "react";
import { motion } from "framer-motion";
import "./Home.css";

const Home = () => {
  return (
    <section id="home" className="home">
      <motion.img
        src="/assets/profile.jpg"
        alt="profile"
        className="profile-img"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      />
      <h1>Raj Tupe</h1>
      <p>Let’s work together 🚀</p>
      <a
        href="https://github.com/your-repo"
        target="_blank"
        rel="noreferrer"
        className="btn"
      >
        GitHub Repo
      </a>
    </section>
  );
};

export default Home;
