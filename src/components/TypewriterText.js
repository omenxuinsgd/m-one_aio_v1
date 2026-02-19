"use client";
import React from 'react';
import { motion } from 'framer-motion';

const TypewriterText = ({ text, delay = 0, speed = 0.03, showCursor = true }) => {
  const words = text.split("");
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: speed, delayChildren: delay } },
  };
  const child = {
    visible: { opacity: 1, display: "inline" },
    hidden: { opacity: 0, display: "none" },
  };

  return (
    <motion.div style={{ display: "flex", flexWrap: "wrap" }} variants={container} initial="hidden" animate="visible">
      {words.map((char, index) => (
        <motion.span variants={child} key={index}>{char === " " ? "\u00A0" : char}</motion.span>
      ))}
      {showCursor && (
        <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-[3px] h-[1em] bg-[#00ffff] ml-1 translate-y-1" />
      )}
    </motion.div>
  );
};

export default TypewriterText;