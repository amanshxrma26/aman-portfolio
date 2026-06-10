"use client";

import { motion, Variants } from "framer-motion";

export default function Quote() {
  const quoteText = "Technology should create opportunities for everyone.";
  const words = quoteText.split(" ");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { y: "110%" },
    visible: {
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom cinematic easing
      },
    },
  };

  return (
    <section
      id="quote"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6 md:px-12 relative overflow-hidden border-t border-b border-white/5"
    >
      {/* Dynamic Background Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.015)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
          className="flex flex-wrap justify-center gap-x-4 gap-y-3 sm:gap-y-6"
        >
          {words.map((word, idx) => (
            <div
              key={idx}
              className="overflow-hidden inline-block py-2"
            >
              <motion.span
                variants={wordVariants}
                className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white uppercase inline-block font-sans select-none"
              >
                {word}
              </motion.span>
            </div>
          ))}
        </motion.div>
        
        {/* Subtle under-title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 0.3, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.0, duration: 1.0 }}
          className="text-[10px] md:text-xs uppercase tracking-widest text-white mt-12 font-bold"
        >
          Aman Sharma • Founder's Philosophy
        </motion.div>
      </div>
    </section>
  );
}
