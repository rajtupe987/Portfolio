import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./Navbar.css";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact Me" },
];

const Navbar = () => {
  const [active, setActive] = useState("home");

  const handleScroll = () => {
    const sections = document.querySelectorAll("section");
    let scrollPos = window.scrollY + 200;

    sections.forEach((sec) => {
      if (
        scrollPos >= sec.offsetTop &&
        scrollPos < sec.offsetTop + sec.offsetHeight
      ) {
        setActive(sec.getAttribute("id") || "home");
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <ul>
        {navLinks.map((link, i) => (
          <motion.li
            key={link.id}
            className={active === link.id ? "active" : ""}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <a href={`#${link.id}`}>{link.label}</a>
            {active === link.id && (
              <motion.div
                layoutId="underline"
                className="underline"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navbar;
