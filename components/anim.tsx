"use client";
import { PropsWithChildren } from "react";
import { motion } from "motion/react";

type RevealProps = PropsWithChildren<{ delay?: number; y?: number }>;
export function Reveal({ children, delay = 0, y = 8 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      style={{ willChange: "opacity, transform" }}
    >
      {children}
    </motion.div>
  );
}

type HoverLiftProps = PropsWithChildren<{ scale?: number }>;
export function HoverLift({ children, scale = 1.02 }: HoverLiftProps) {
  return (
    <motion.div
      whileHover={{ scale }}
      transition={{ duration: 0.12, ease: "linear" }}
      style={{ willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}
