import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../styles/animations";
import "./Home.css";
import profileImg from "../assets/raj-profile.jpg";

const Home = () => {
  return (
    <section id="home" className="home">
      <motion.div
        className="home-container"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Left Side - Profile Image */}
        <motion.div className="home-left" variants={fadeInUp}>
          <motion.img
            src={profileImg}
            alt="profile"
            className="profile-img"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>

        {/* Right Side - Text */}
        <motion.div className="home-right" variants={fadeInUp}>
          <motion.h1
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Raj Tupe
          </motion.h1>

          <motion.p
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="tagline"
          >
            Let’s work together 🚀
          </motion.p>

          <motion.a
            href="https://github.com/your-repo"
            target="_blank"
            rel="noreferrer"
            className="btn"
            whileHover={{
              scale: 1.1,
              boxShadow: "0px 0px 15px rgba(255,255,255,0.6)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            GitHub Repo
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;
