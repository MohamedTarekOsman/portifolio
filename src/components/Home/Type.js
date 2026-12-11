import React from "react";
import Typewriter from "typewriter-effect";

const roles = [
  "Software Engineer",
  "Front End Developer",
  "Back End Developer",
  "MERN Stack Developer",
];

function Type() {
  // Skip the looping animation for anyone who asked their system to reduce motion.
  const reduceMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    return <span className="Typewriter__wrapper">{roles[0]}</span>;
  }

  return (
    <Typewriter
      options={{
        strings: roles,
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
