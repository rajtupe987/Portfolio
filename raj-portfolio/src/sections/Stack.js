import React from "react";
import { FaHtml5, FaCss3Alt, FaReact, FaJs, FaNode } from "react-icons/fa";
// import "./Stack.css";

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
      <h2>My Tech Stack</h2>
      <div className="stack-grid">
        {tech.map((t, i) => (
          <div key={i} className="stack-card">
            {t.icon}
            <p>{t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stack;
