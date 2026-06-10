"use client";

import { motion, Variants } from "framer-motion";
import { AlertCircle, Eye, Hammer, Award, ArrowRight } from "lucide-react";

export default function FeaturedProject() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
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
      id="projects"
      className="py-32 bg-black text-white px-6 md:px-12 relative overflow-hidden border-t border-white/5"
    >
      {/* Decorative Radial Background */}
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-white/[0.015] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-semibold block mb-4">
            Featured Startup
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
            NIRMAAN
          </h2>
          <p className="text-gray-400 font-light mt-4 max-w-xl text-sm md:text-base">
            Digitizing informal labor markets to empower daily-wage construction workers with direct jobs and financial inclusion.
          </p>
        </div>

        {/* Hero Section Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
        >
          {/* Main Visual/Hero Column */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 bg-neutral-950 border border-white/5 rounded-3xl p-8 md:p-12 flex flex-col justify-between group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.03),transparent_60%)] pointer-events-none" />
            <div>
              <div className="inline-block px-3 py-1 bg-white/5 rounded-full text-[9px] uppercase tracking-widest text-white/70 mb-8 border border-white/15">
                Primary Startup
              </div>
              <h3 className="text-3xl md:text-5xl font-black tracking-tight mb-6 uppercase text-white leading-tight">
                Empowering the Backbones of Infrastructure.
              </h3>
              <p className="text-gray-400 font-light leading-relaxed mb-8 md:max-w-xl">
                Nirmaan is a dual-app marketplace connecting daily-wage blue-collar workers with construction contractors. By automating matching, credentials verification, and payments, Nirmaan provides transparent hiring and financial security to a massive, previously underserved labor economy.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8 mt-4">
              <div>
                <span className="text-2xl md:text-3xl font-bold block text-white">25%</span>
                <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">Income Increase</span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-bold block text-white">Direct</span>
                <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">Hiring Match</span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-bold block text-white">Escrow</span>
                <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">Daily Wage</span>
              </div>
            </div>
          </motion.div>

          {/* Details Sidebar (Bento Grid of Problem, Vision, Features, Impact) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Problem Card */}
            <motion.div
              variants={itemVariants}
              className="bg-neutral-950/80 border border-white/5 hover:border-white/10 transition-colors rounded-2xl p-6 relative group"
            >
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-white/60 group-hover:text-white shrink-0 transition-colors" />
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-white/50 mb-1 font-semibold">The Problem</h4>
                  <h5 className="text-lg font-bold text-white mb-2">Fragmented & Exploitative Market</h5>
                  <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
                    Physical "labour chowks" are unorganized, leaving daily-wage earners vulnerable to middlemen commission cuts, volatile work availability, and wage theft.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              variants={itemVariants}
              className="bg-neutral-950/80 border border-white/5 hover:border-white/10 transition-colors rounded-2xl p-6 relative group"
            >
              <div className="flex gap-4">
                <Eye className="w-6 h-6 text-white/60 group-hover:text-white shrink-0 transition-colors" />
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-white/50 mb-1 font-semibold">The Vision</h4>
                  <h5 className="text-lg font-bold text-white mb-2">Transparency & Credit Identity</h5>
                  <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
                    Create a secure digital identity for daily workers, enabling them to establish formal banking transaction histories and access micro-credits.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Features Card */}
            <motion.div
              variants={itemVariants}
              className="bg-neutral-950/80 border border-white/5 hover:border-white/10 transition-colors rounded-2xl p-6 relative group"
            >
              <div className="flex gap-4">
                <Hammer className="w-6 h-6 text-white/60 group-hover:text-white shrink-0 transition-colors" />
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-white/50 mb-1 font-semibold">The Features</h4>
                  <h5 className="text-lg font-bold text-white mb-2">Dual App & Escrow Wages</h5>
                  <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
                    A matching backend utilizing geolocation routing, verified contractor/worker profiles, and digital escrow account payment releases for day-to-day work.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Impact Card */}
            <motion.div
              variants={itemVariants}
              className="bg-neutral-950/80 border border-white/5 hover:border-white/10 transition-colors rounded-2xl p-6 relative group"
            >
              <div className="flex gap-4">
                <Award className="w-6 h-6 text-white/60 group-hover:text-white shrink-0 transition-colors" />
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-white/50 mb-1 font-semibold">The Impact</h4>
                  <h5 className="text-lg font-bold text-white mb-2">Direct Job Placement</h5>
                  <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
                    Removing labor brokers translates into higher wages for workers and lower transaction friction for contractors, building an inclusive ecosystem.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
