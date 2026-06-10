"use client";

import { motion, Variants } from "framer-motion";
import { Terminal, Database, Cpu, Code2, Globe, Settings, LayoutGrid, Award } from "lucide-react";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


interface SkillItem {
  name: string;
  category: string;
  description: string;
  icon: any;
}

const skills: SkillItem[] = [
  {
    name: "Python",
    category: "Languages",
    description: "Data pipelines, automation scripts, and server backends.",
    icon: Terminal,
  },
  {
    name: "Java",
    category: "Languages",
    description: "Object-oriented applications and concurrent service architectures.",
    icon: Cpu,
  },
  {
    name: "C++",
    category: "Languages",
    description: "Low-latency operations, algorithms, and system programming.",
    icon: Code2,
  },
  {
    name: "JavaScript",
    category: "Frontend/Backend",
    description: "Full stack engineering, async loops, and event-driven interfaces.",
    icon: Globe,
  },
  {
    name: "React",
    category: "Frontend",
    description: "Dynamic frontend states, reusable UI trees, and modular components.",
    icon: LayoutGrid,
  },
  {
    name: "Next.js",
    category: "Frontend",
    description: "Production web applications, SSR, API routes, and optimization.",
    icon: Award,
  },
  {
    name: "Node.js",
    category: "Backend",
    description: "Event-driven REST APIs, WebSockets, and scalable system servers.",
    icon: Settings,
  },
  {
    name: "MongoDB",
    category: "Database",
    description: "NoSQL document stores, aggregation pipelines, and schema designs.",
    icon: Database,
  },
  {
    name: "Git & GitHub",
    category: "Tools",
    description: "Version branching, collaborative repos, and GitHub Actions CI/CD.",
    icon: Github,
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    description: "Utility CSS styling, custom theme tokens, and premium layouts.",
    icon: LayoutGrid,
  },
];

export default function Skills() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="skills"
      className="py-32 bg-black text-white px-6 md:px-12 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-semibold block mb-4">
            Technical Stack
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
            SKILLS & TOOLS
          </h2>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6"
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                className="bg-neutral-950 border border-white/5 hover:border-white/15 hover:bg-neutral-900/40 transition-all duration-300 rounded-xl p-6 flex flex-col justify-between group cursor-default"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors duration-300" />
                    <span className="text-[8px] uppercase tracking-widest text-gray-600 font-bold">
                      {skill.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:tracking-wider transition-all duration-300">
                    {skill.name}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-light group-hover:text-gray-400 transition-colors">
                    {skill.description}
                  </p>
                </div>

                <div className="w-full h-[1px] bg-white/5 mt-6 group-hover:bg-white/10 transition-colors" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
