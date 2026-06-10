"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedProject from "@/components/FeaturedProject";
import SecondaryProject from "@/components/SecondaryProject";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Quote from "@/components/Quote";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Cinematic intro loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main page sections - Fade in smoothly on load complete */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="flex flex-col min-h-screen bg-black text-white overflow-hidden"
        >
          <Navbar />
          <main className="flex-grow">
            <Hero />
            <About />
            <FeaturedProject />
            <SecondaryProject />
            <Skills />
            <Experience />
            <Achievements />
            <Quote />
            <Blog />
            <Contact />
          </main>
        </motion.div>
      )}
    </>
  );
}
