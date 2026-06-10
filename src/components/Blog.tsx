"use client";

import { useState, useMemo } from "react";
import { Search, X, Calendar, Clock, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  content: string;
  featured: boolean;
}

const mockPosts: BlogPost[] = [
  {
    id: "nirmaan-journey",
    title: "The Nirmaan Journey: Digitizing Informal Labor Economies",
    category: "Startups",
    date: "June 08, 2026",
    readTime: "5 min read",
    tags: ["Labor Market", "Fintech", "Social Impact"],
    featured: true,
    excerpt: "Traditional labor chowks are unorganized and exploitative. Here is how Nirmaan leverages geolocation and escrow-backed payments to empower daily-wage construction workers.",
    content: `Building Nirmaan has been an exercise in designing technology for the people who build our physical world. Every morning in India, millions of daily wage construction workers gather at local "labour chowks"—informal street corners—hoping a contractor will hire them. 

The transaction is highly friction-prone. Workers are selected based on appearance, middlemen demand significant commission cuts, and workers have no recourse if a contractor refuses to pay at the end of the day.

### Enter Nirmaan

We designed Nirmaan to digitize this marketplace from the ground up:
1. **Direct Geolocation Match**: Contractors post jobs on the Business App, which immediately pings qualified workers nearby on their Rojgar App.
2. **Escrow-Backed Wage Security**: Contractors deposit daily wages in an escrow system upon matching, ensuring that once the work is completed, payment is instantly released to the worker's digital wallet.
3. **Formal Financial Identities**: By logging daily earnings digitally, workers build a verified credit and transaction record, granting them access to formal micro-loans and banking services for the first time.

Technology shouldn't just optimize convenient services; it must solve fundamental inequalities. Nirmaan is our step toward creating opportunities for everyone.`,
  },
  {
    id: "emoz-ai-edge",
    title: "Local-First AI with emo-z: Mood Mapping on the Edge",
    category: "Tech",
    date: "May 20, 2026",
    readTime: "4 min read",
    tags: ["On-Device AI", "Privacy", "Expressive UI"],
    featured: false,
    excerpt: "Messaging apps strip away human subtext. Inside the architecture of emo-z: analyzing textual mood locally on mobile processors to render responsive themes.",
    content: `When we talk to friends face-to-face, we read their posture, facial muscles, and vocal tone. In text chats, we read characters. A simple "OK" can mean agreement, indifference, or suppressed anger. Emojis and stickers help, but they are static and manual.

With **emo-z**, we wanted to create an expressive communication layer that automatically represents mood.

### Privacy First: Local-First Inference

A key constraint was privacy. Analyzing personal conversations in the cloud was an absolute dealbreaker. To resolve this, emo-z operates entirely local-first:
- We leverage lightweight, optimized Natural Language Processing (NLP) models compiled for on-device accelerators (Apple Neural Engine, Android NPUs).
- Conversations are processed in real-time on-device, yielding basic sentiment vectors (positivity, stress, excitement, fatigue) without sending data to servers.
- The UI reacts immediately—changing backgrounds, typography weights, and vibration patterns depending on the context.

By keeping computing on the edge, we respect user privacy while restoring the emotional rich-text of human speech to the digital realm.`,
  },
  {
    id: "friction-vs-features",
    title: "Why Founders Must Solve Real Friction, Not Just Code Features",
    category: "Startups",
    date: "April 15, 2026",
    readTime: "3 min read",
    tags: ["Entrepreneurship", "Product Design", "Philosophy"],
    featured: false,
    excerpt: "Building software is easier than ever. The hard part is identifying the exact points of societal friction and creating systems that people actually adopt.",
    content: `One of the biggest traps for student founders is building in a vacuum. We sit in our rooms, code clean React frontends, set up microservices, and release tools that nobody asked for. 

Building is comfort. Talking to users is uncomfortable.

### Finding the Friction Point

When designing Nirmaan, we initially thought workers would want a complex profile system with certifications and video resumes. But when we went to the actual labor chowks and interviewed daily wage workers, we realized:
- Many had low literacy rates or didn't speak the language used in major apps.
- A high percentage did not own premium smartphones, requiring a super-light interface.
- Their immediate friction was not "having a resume"—it was knowing they would actually get paid at 6 PM.

By focusing on escrow-based security and one-click voice matches, we designed for the ground reality rather than our developers' ideals. Always solve friction, not features.`,
  },
  {
    id: "cinematic-web",
    title: "Cinematic Web Design: Moving Beyond Standard Templates",
    category: "Design",
    date: "March 10, 2026",
    readTime: "6 min read",
    tags: ["GSAP", "UX Design", "Animations"],
    featured: true,
    excerpt: "Web applications are shifting from rigid grids to interactive narratives. How to utilize GSAP scroll triggers and Framer Motion to create memorable experiences.",
    content: `For years, web design has been dominated by standardized layouts: a hero block, a three-column features row, and a basic pricing grid. While highly functional, these templates lack soul. They fail to tell a brand's story.

With modern animation libraries like GSAP and Framer Motion, developers can build cinematic web pages that guide user emotion.

### Guidelines for Premium Motion

1. **Purpose-Driven Timing**: Animations should feel like physical objects. Avoid linear easing. Use cubic-bezier curves (e.g., 'power4.out' in GSAP) to simulate natural inertia.
2. **Scroll Orchestration**: Link layout shifts to scroll progression. This gives users agency, letting them reveal information at their own pace.
3. **Subtle Micro-Interactions**: Hover states should feel organic. A slight scale on cards, a moving gradient border, or cursor tracking builds a tactile sensation that makes a website feel alive.

Design is not just what it looks like; it's how it feels and flows.`,
  },
];

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const categories = ["All", "Startups", "Tech", "Design"];

  // Filter posts based on search query and category
  const filteredPosts = useMemo(() => {
    return mockPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section
      id="blog"
      className="py-32 bg-black text-white px-6 md:px-12 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-semibold block mb-4">
              Founders Log
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
              READ MY BLOG
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search articles or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-950 border border-white/5 focus:border-white/20 rounded-full pl-11 pr-5 py-3 text-xs text-white placeholder-gray-500 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5 mb-12 border-b border-white/5 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-[10px] uppercase tracking-widest font-semibold transition-all duration-300 border ${
                selectedCategory === category
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-gray-400 border-white/10 hover:border-white/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setActivePost(post)}
              className="bg-neutral-950 border border-white/5 hover:border-white/15 rounded-2xl p-6 md:p-8 flex flex-col justify-between group cursor-pointer transition-all duration-500 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center gap-4 text-gray-500 text-[10px] uppercase tracking-widest font-semibold mb-6">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <div className="flex justify-between items-start gap-4 mb-4">
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-gray-300 transition-colors leading-tight">
                    {post.title}
                  </h3>
                  {post.featured && (
                    <span className="shrink-0 text-[8px] font-black uppercase tracking-widest bg-white text-black px-2 py-1 rounded">
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-gray-500 text-xs md:text-sm leading-relaxed font-light mb-8 group-hover:text-gray-400 transition-colors">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-4">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] uppercase tracking-widest text-gray-400 bg-white/5 px-2.5 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-widest text-white font-bold group-hover:gap-2 transition-all">
                  Read <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}

          {filteredPosts.length === 0 && (
            <div className="col-span-2 text-center py-20 border border-dashed border-white/5 rounded-xl">
              <p className="text-gray-500 text-sm font-light">No articles matched your criteria.</p>
            </div>
          )}
        </div>

      </div>

      {/* Blog Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 md:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-950 border border-white/10 max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-2xl p-6 md:p-10 scrollbar-thin scrollbar-thumb-neutral-800"
            >
              {/* Modal Top Bar */}
              <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-2">
                    {activePost.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                    {activePost.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActivePost(null)}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/5"
                  aria-label="Close Modal"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Meta information */}
              <div className="flex items-center gap-4 text-gray-500 text-xs font-semibold mb-8">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {activePost.date}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {activePost.readTime}
                </span>
              </div>

              {/* Article Content */}
              <div className="prose prose-invert prose-sm md:prose-base max-w-none text-gray-400 font-light leading-relaxed space-y-6 select-text whitespace-pre-wrap">
                {activePost.content}
              </div>

              {/* Modal Footer Tags */}
              <div className="border-t border-white/5 mt-10 pt-6 flex flex-wrap gap-2">
                {activePost.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] uppercase tracking-widest text-white/50 bg-white/5 px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
