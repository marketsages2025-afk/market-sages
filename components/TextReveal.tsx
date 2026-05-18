'use client';

import { motion } from 'motion/react';

export const TextReveal = ({ 
  text, 
  className = "", 
  delay = 0 
}: { 
  text: string; 
  className?: string;
  delay?: number;
}) => {
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: "100%",
      rotate: 5,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      style={{ 
        overflow: "hidden", 
        display: "flex", 
        flexWrap: "wrap",
        paddingTop: "0.2em",
        paddingBottom: "0.2em",
        marginTop: "-0.2em",
        marginBottom: "-0.2em",
      }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          style={{ marginRight: "0.25em", display: "inline-block" }}
          key={index}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};
