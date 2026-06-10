"use client";

import { motion, Variants } from "framer-motion";
import { Smile, Sparkles, MessageSquareHeart, ShieldAlert } from "lucide-react";

export default function SecondaryProject() {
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
      id="secondary-project"
      className="py-24 bg-black text-white px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-semibold block mb-4">
            Active Venture
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase">
            EMO-Z
          </h2>
          <p className="text-gray-400 font-light mt-3 max-w-xl text-sm">
            Bridging digital expression and AI emotional mapping to cultivate empathetic, expressive, and humanized chat systems.
          </p>
        </div>

        {/* Content Box */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch"
        >
          {/* Main Context Card */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 bg-neutral-950 border border-white/5 rounded-2xl p-8 md:p-10 hover:border-white/10 transition-all duration-500 flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] to-transparent pointer-events-none" />
            <div>
              <Smile className="w-8 h-8 text-white/50 mb-6 group-hover:text-white transition-colors duration-300" />
              <h3 className="text-2xl font-bold mb-4">AI-Driven Emotional Context</h3>
              <p className="text-gray-400 font-light leading-relaxed mb-6">
                Most digital messaging platforms filter out the subtleties of human mood and inflection. **emo-z** is built to analyze communication patterns using localized, private AI models. It translates raw text into responsive visual expressions and micro-vibrations, helping friends and teams better understand context, tone, and state-of-mind.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
              <span className="text-[10px] uppercase tracking-widest text-white/40 bg-white/5 px-3 py-1.5 rounded-full">Natural Language Processing</span>
              <span className="text-[10px] uppercase tracking-widest text-white/40 bg-white/5 px-3 py-1.5 rounded-full">Emotion Mapping</span>
              <span className="text-[10px] uppercase tracking-widest text-white/40 bg-white/5 px-3 py-1.5 rounded-full">User Experience</span>
            </div>
          </motion.div>

          {/* Quick Specs Column */}
          <div className="flex flex-col gap-6">
            
            {/* Feature 1 */}
            <motion.div
              variants={itemVariants}
              className="bg-neutral-950 border border-white/5 rounded-2xl p-6 flex gap-4 items-start group hover:border-white/10 transition-colors"
            >
              <MessageSquareHeart className="w-5 h-5 text-white/50 group-hover:text-white transition-colors mt-0.5 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-white mb-1">Expressive Messaging</h4>
                <p className="text-gray-400 text-xs font-light leading-relaxed">
                  Transforms UI colors, avatars, and animations dynamically in response to detected emotional sentiments.
                </p>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              variants={itemVariants}
              className="bg-neutral-950 border border-white/5 rounded-2xl p-6 flex gap-4 items-start group hover:border-white/10 transition-colors"
            >
              <Sparkles className="w-5 h-5 text-white/50 group-hover:text-white transition-colors mt-0.5 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-white mb-1">Predictive Empathy</h4>
                <p className="text-gray-400 text-xs font-light leading-relaxed">
                  Identifies digital fatigue and suggests positive phrasing or micro-breaks to enhance interpersonal wellness.
                </p>
              </div>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              variants={itemVariants}
              className="bg-neutral-950 border border-white/5 rounded-2xl p-6 flex gap-4 items-start group hover:border-white/10 transition-colors"
            >
              <ShieldAlert className="w-5 h-5 text-white/50 group-hover:text-white transition-colors mt-0.5 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-white mb-1">Local Edge Security</h4>
                <p className="text-gray-400 text-xs font-light leading-relaxed">
                  Processes user conversations entirely on-device, prioritizing privacy and ensuring zero chat data leaks to cloud servers.
                </p>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
