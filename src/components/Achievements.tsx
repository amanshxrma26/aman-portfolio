"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

interface CounterProps {
  value: number;
  duration?: number;
}

function Counter({ value, duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    // Cap step increments to be smooth
    const steps = Math.min(end, 50);
    const increment = end / steps;
    const incrementTime = totalMiliseconds / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

interface StatItem {
  label: string;
  value: number;
  suffix: string;
  subText: string;
}

const stats: StatItem[] = [
  {
    label: "Projects Built",
    value: 12,
    suffix: "+",
    subText: "Web apps, APIs, automation workflows, and active startup systems.",
  },
  {
    label: "Hackathons",
    value: 8,
    suffix: "",
    subText: "Competed in high-intensity sprints building tech prototypes.",
  },
  {
    label: "Certifications",
    value: 15,
    suffix: "+",
    subText: "Advanced subjects in full-stack dev, cloud computing, and databases.",
  },
  {
    label: "Teams Led",
    value: 6,
    suffix: "",
    subText: "Guided agile groups in university clubs, hack sprints, and projects.",
  },
];

export default function Achievements() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="achievements"
      className="py-32 bg-black text-white px-6 md:px-12 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Achievements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="flex flex-col justify-between p-6 border border-white/5 bg-neutral-950/40 rounded-xl hover:border-white/10 transition-colors cursor-default"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-4">
                  {stat.label}
                </span>
                
                <h3 className="text-6xl md:text-7xl font-black tracking-tight text-white mb-4">
                  <Counter value={stat.value} />
                  {stat.suffix}
                </h3>
              </div>

              <div>
                <div className="w-10 h-[1px] bg-white/20 mb-4" />
                <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed">
                  {stat.subText}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
