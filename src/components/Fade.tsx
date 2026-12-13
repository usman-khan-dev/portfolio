"use client";
import { motion, useReducedMotion } from "framer-motion";

// One purposeful entrance for the hero. Skipped when the visitor prefers reduced motion.
export default function Fade({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
