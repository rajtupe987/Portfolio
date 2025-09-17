import React, { useState, useEffect } from "react";
import "./Navbar.css";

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
        setActive(sec.getAttribute("id"));
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <ul>
        <li className={active === "home" ? "active" : ""}><a href="#home">Home</a></li>
        <li className={active === "about" ? "active" : ""}><a href="#about">About</a></li>
        <li className={active === "stack" ? "active" : ""}><a href="#stack">Stack</a></li>
        <li className={active === "projects" ? "active" : ""}><a href="#projects">Projects</a></li>
        <li className={active === "contact" ? "active" : ""}><a href="#contact">Contact Me</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
