import React from "react";
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Stack from "./sections/Stack";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import "./styles/global.css";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Stack />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
