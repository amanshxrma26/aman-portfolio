"use client";

import { motion, Variants } from "framer-motion";
import { Briefcase, Trophy, Flame, Compass } from "lucide-react";

interface TimelineItem {
  year: string;
  category: "startup" | "hackathon" | "project" | "leadership";
  role: string;
  company: string;
  description: string;
  icon: any;
}

const timelineData: TimelineItem[] = [
  {
    year: "2025 - Present",
    category: "startup",
    role: "Founder & Lead Architect",
    company: "Nirmaan & emo-z",
    description: "Designing the systems infrastructure for Nirmaan, a digital labor marketplace connecting daily-wage builders directly to employers. Simultaneously engineering emo-z to map digital messaging emotions locally using on-device neural processing.",
    icon: Briefcase,
  },
  {
    year: "2024",
    category: "hackathon",
    role: "Team Captain & Full Stack Dev",
    company: "National Hackathons & Innovations",
    description: "Led development sprint teams to build predictive models and web frontends under 36-hour bounds. Awarded for elegant UI architecture and high-performance backend pipelines.",
    icon: Trophy,
  },
  {
    year: "2023 - 2024",
    category: "project",
    role: "Independent Open-Source Developer",
    company: "GitHub / Personal Lab",
    description: "Engineered automation suites, system tools, and custom database APIs. Focused on optimizing database read/write latencies and building high-performance dev tools.",
    icon: Compass,
  },
  {
    year: "2022 - 2023",
    category: "leadership",
    role: "Developer Lead & Instructor",
    company: "University Tech Circle",
    description: "Mentored over 50+ students in Web Development fundamentals. Organized hack-challenges, structured Git workflow walkthroughs, and coordinated collaborative mock startup pitches.",
    icon: Flame,
  },
];

export default function Experience() {
  const lineVariants: Variants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const rightCardVariants: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="experience"
      className="py-32 bg-black text-white px-6 md:px-12 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-24 text-center md:text-left">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-semibold block mb-4">
            Professional Track
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
            EXPERIENCE TIMELINE
          </h2>
        </div>

        {/* Timeline Structure */}
        <div className="relative mt-12 md:mt-20">
          
          {/* Vertical timeline center line */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 origin-top transform md:-translate-x-1/2 pointer-events-none"
          />

          <div className="space-y-16">
            {timelineData.map((item, idx) => {
              const Icon = item.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.year}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  
                  {/* Circle Icon Indicator */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-black border border-white/20 flex items-center justify-center transform -translate-x-1/2 z-10 hover:border-white transition-colors duration-300">
                    <Icon className="w-3.5 h-3.5 text-white/70" />
                  </div>

                  {/* Spacer Column (Desktop only) */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Column */}
                  <motion.div
                    variants={isEven ? rightCardVariants : cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12 flex flex-col justify-center"
                  >
                    <div className="bg-neutral-950 border border-white/5 hover:border-white/15 transition-all duration-300 rounded-xl p-6 md:p-8 cursor-default">
                      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                          {item.year}
                        </span>
                        <span className="text-[8px] font-extrabold uppercase tracking-widest bg-white/5 border border-white/10 px-2.5 py-1 rounded text-gray-300">
                          {item.category}
                        </span>
                      </div>
                      
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                        {item.role}
                      </h3>
                      <h4 className="text-sm font-light text-gray-400 mb-4 tracking-wide">
                        {item.company}
                      </h4>
                      
                      <p className="text-gray-500 text-xs md:text-sm leading-relaxed font-light hover:text-gray-400 transition-colors duration-300">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
