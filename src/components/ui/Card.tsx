"use client";

import React from "react";
import { motion } from "framer-motion";

type CardProps = {
  className?: string;
  children: React.ReactNode;
  delay?: number;
};

export function Card({ className = "", children, delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      whileHover={{ y: -6 }}
      className={`glass-panel group relative overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${className}`}
    >
      {/* Subtle warm wash on hover to keep the motion restrained */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/6 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
export default Card;
