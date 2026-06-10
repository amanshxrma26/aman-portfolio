"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Hero() {
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

  // Mouse coordinates mapped to springs for a buttery parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 200, mass: 1 };
  
  // Create transformed motion values for text parallax
  const textXVal = useTransform(mouseX, (x) => x * -15);
  const textYVal = useTransform(mouseY, (y) => y * -15);
  const textX = useSpring(textXVal, springConfig);
  const textY = useSpring(textYVal, springConfig);

  // Create transformed motion values for image parallax
  const imgXVal = useTransform(mouseX, (x) => x * 30);
  const imgYVal = useTransform(mouseY, (y) => y * 30);
  const imgX = useSpring(imgXVal, springConfig);
  const imgY = useSpring(imgYVal, springConfig);

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize coordinate offset to range [-0.5, 0.5]
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Roles to display
  const roles = ["Computer Science Student", "Founder", "Builder", "Problem Solver"];

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center bg-black overflow-hidden pt-20 px-6 md:px-12"
    >
      {/* Decorative background grid/lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      {/* Futuristic glowing spot */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-white/[0.02] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Side: Large Typography */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Roles list */}
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 mb-6">
            {roles.map((role, index) => (
              <span
                key={role}
                className="flex items-center text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-semibold"
              >
                {role}
                {index < roles.length - 1 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 ml-3 inline-block" />
                )}
              </span>
            ))}
          </div>

          {/* Name Display */}
          <motion.div
            style={{
              x: textX,
              y: textY,
            }}
            className="mb-8"
          >
            <h1 className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter text-white leading-[0.85] uppercase select-none">
              AMAN <br />
              <span className="text-white/90">SHARMA</span>
            </h1>
          </motion.div>

          {/* Tagline */}
          <p className="text-base md:text-lg text-gray-400 font-light max-w-lg leading-relaxed mb-10">
            "I build products, systems and opportunities that solve real-world problems."
          </p>

          {/* Buttons CTA */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToSection("#projects")}
              className="px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest bg-white text-black border border-white hover:bg-transparent hover:text-white transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.15)] flex items-center gap-2 group"
            >
              View Projects <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={() => scrollToSection("#blog")}
              className="px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest bg-transparent text-white border border-white/20 hover:border-white transition-all duration-300"
            >
              Read My Blog
            </button>

            <button
              onClick={() => scrollToSection("#contact")}
              className="px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest text-gray-400 hover:text-white transition-colors duration-300"
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Side: Portrait Image with Mouse Parallax */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            style={{
              x: imgX,
              y: imgY,
            }}
            className="relative w-[280px] h-[350px] sm:w-[320px] sm:h-[400px] md:w-[380px] md:h-[475px] rounded-lg overflow-hidden group border border-white/5 shadow-2xl"
          >
            <Image
              src="/portrait.jpg"
              alt="Aman Sharma"
              fill
              priority
              sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, 380px"
              className="object-cover grayscale group-hover:scale-105 transition-transform duration-700 ease-out brightness-90 contrast-[1.05]"
            />
            {/* Elegant glass shadow effects */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 border border-white/10 rounded-lg pointer-events-none transition-colors duration-500 group-hover:border-white/20" />
          </motion.div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <span className="text-[9px] uppercase tracking-widest text-white">Scroll Down</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>
    </section>
  );
}
