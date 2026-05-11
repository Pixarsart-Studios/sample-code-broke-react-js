"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ScrambleText = ({ text }) => {
  const [displayedText, setDisplayedText] = useState(text.split(""));
  const scrambleChars = "<div><p>0101010</p></div>";
  const [scrambling, setScrambling] = useState(true);

  useEffect(() => {
    if (!scrambling) return;

    const scramble = (step) => {
      if (step > 20) {
        // Stop scrambling after 40 frames (~2 seconds)
        setDisplayedText(text.split(""));
        setScrambling(false);
        return;
      }

      setDisplayedText((prev) =>
        prev.map((char, i) =>
          Math.random() > 0.5
            ? scrambleChars[Math.floor(Math.random() * scrambleChars.length)]
            : text[i]
        )
      );

      requestAnimationFrame(() => scramble(step + 1));
    };

    scramble(0); // Start the scramble
  }, [scrambling, text]);

  // Start scrambling again after 4 seconds
  useEffect(() => {
    if (scrambling) return;

    const timer = setTimeout(() => {
      setScrambling(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, [scrambling]);

  return (
    <div style={{ display: "inline-block" }}>
      {displayedText.map((char, i) => (
        <motion.span
          key={i}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
};

export default ScrambleText;
