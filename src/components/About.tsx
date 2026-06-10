"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { BookOpen, Lightbulb, Rocket, Users } from "lucide-react";

export default function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="about"
      className="py-32 bg-black text-white px-6 md:px-12 relative overflow-hidden"
    >
      {/* Decorative Blur Spot */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-white/[0.01] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-semibold block mb-4">
            Introduction
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
            WHO I AM
          </h2>
        </div>

        {/* Bento Grid Layout (3-Column Layout on Desktop) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {/* Row 1, Card 1: Core Narrative (Large - spans 2 cols on desktop) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-neutral-950/80 border border-white/5 rounded-2xl p-8 md:p-10 hover:border-white/10 transition-colors duration-500 flex flex-col justify-between group relative overflow-hidden backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
            <div>
              <BookOpen className="w-8 h-8 text-white/60 mb-6 group-hover:text-white transition-colors duration-300" />
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Computer Science Student & Builder</h3>
              <p className="text-gray-400 font-light leading-relaxed mb-6">
                Currently pursuing Computer Science, I bridge the gap between academic theory and practical software engineering. My focus is on writing clean code, architecting scalable systems, and engineering digital solutions to tackle everyday problems.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
              <span className="text-[10px] uppercase tracking-widest text-white/50 bg-white/5 px-3 py-1.5 rounded-full">Systems Architecture</span>
              <span className="text-[10px] uppercase tracking-widest text-white/50 bg-white/5 px-3 py-1.5 rounded-full">Full Stack</span>
              <span className="text-[10px] uppercase tracking-widest text-white/50 bg-white/5 px-3 py-1.5 rounded-full">Data Structures</span>
            </div>
          </motion.div>

          {/* Row 1, Card 2: Portrait Image (Spans 1 col on desktop) */}
          <motion.div
            variants={cardVariants}
            className="bg-neutral-950/80 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-colors duration-500 relative min-h-[320px] group backdrop-blur-sm flex flex-col justify-end"
          >
            <Image
              src="/about-portrait.jpg"
              alt="Aman Sharma Selfie"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover grayscale group-hover:scale-105 transition-transform duration-700 ease-out brightness-95 contrast-[1.05]"
            />
            {/* Dark gradient mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="text-[9px] uppercase tracking-widest text-white/50 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 font-semibold">
                Self Portrait
              </span>
            </div>
          </motion.div>

          {/* Row 2, Card 3: Entrepreneurial Mindset (Spans 1 col on desktop) */}
          <motion.div
            variants={cardVariants}
            className="bg-neutral-950/80 border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors duration-500 flex flex-col justify-between group relative overflow-hidden backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
            <div>
              <Lightbulb className="w-8 h-8 text-white/60 mb-6 group-hover:text-white transition-colors duration-300" />
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Entrepreneurial Drive</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                I operate at the intersection of business strategy and engineering. I believe in launching fast, validating hypotheses with real users, and iterating based on data.
              </p>
            </div>
            <div className="pt-4 text-xs tracking-widest uppercase text-white/40 group-hover:text-white transition-colors duration-300">
              Iterate & Innovate
            </div>
          </motion.div>

          {/* Row 2, Card 4: Startup Builder (Spans 1 col on desktop) */}
          <motion.div
            variants={cardVariants}
            className="bg-neutral-950/80 border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors duration-500 flex flex-col justify-between group relative overflow-hidden backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
            <div>
              <Rocket className="w-8 h-8 text-white/60 mb-6 group-hover:text-white transition-colors duration-300" />
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Active Ventures</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Co-founding and building **Nirmaan** (my primary startup connecting daily wage labourers to contractors) and engineering **emo-z** (a next-gen platform mapping digital expressions and emotion).
              </p>
            </div>
            <div className="pt-4 text-xs tracking-widest uppercase text-white/40 group-hover:text-white/80 transition-colors duration-300">
              Nirmaan • emo-z
            </div>
          </motion.div>

          {/* Row 2, Card 5: Passion for Social Impact (Spans 1 col on desktop) */}
          <motion.div
            variants={cardVariants}
            className="bg-neutral-950/80 border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors duration-500 flex flex-col justify-between group relative overflow-hidden backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
            <div>
              <Users className="w-8 h-8 text-white/60 mb-6 group-hover:text-white transition-colors duration-300" />
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Social Impact</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Technology should not exist in a vacuum. My core passion lies in identifying societal friction points and engineering digital tools that create economic opportunities, placing agency back in the hands of daily-wage workers.
              </p>
            </div>
            <div className="pt-4 text-xs tracking-widest uppercase text-white/40 group-hover:text-white transition-colors duration-300">
              Solve Real Problems
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
