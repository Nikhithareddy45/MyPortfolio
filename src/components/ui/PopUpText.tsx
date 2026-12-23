"use client";
import { motion } from "framer-motion";

export default function PopUpText({ text }: { text: string }) {
  const letters = text.split("");

  return (
    <span className="inline-block">
      {letters.map((letter, i) => (
        <motion.span
         whileHover={{ scale: 1.15,}}
          key={i}
          custom={i}
          initial="hidden"
          animate="visible"
          className="inline-block"
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );  
}
