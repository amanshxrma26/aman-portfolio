"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const portraitContainerRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Fade out the entire loader screen
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.7,
            ease: "power3.inOut",
            onComplete: onComplete,
          });
        },
      });

      // 1. Initial State: White bg, name center black.
      gsap.set(containerRef.current, { backgroundColor: "#ffffff" });
      gsap.set(nameRef.current, { color: "#000000", opacity: 0, scale: 0.95, letterSpacing: "-0.05em" });
      gsap.set(portraitContainerRef.current, { y: 120, scale: 0.9, opacity: 0 });
      gsap.set(marqueeRef.current, { x: "-50%", opacity: 0 });
      gsap.set(taglineRef.current, { opacity: 0, y: 15 });

      // 2. Name appears in white mode
      tl.to(nameRef.current, {
        opacity: 1,
        scale: 1,
        letterSpacing: "0.05em",
        duration: 0.7,
        ease: "power4.out",
      });

      // 3. Smooth transition to Dark Mode (bg turns black, name turns white)
      tl.to(
        containerRef.current,
        {
          backgroundColor: "#000000",
          duration: 0.9,
          ease: "power3.inOut",
        },
        "+=0.2"
      );

      tl.to(
        nameRef.current,
        {
          color: "#ffffff",
          duration: 0.9,
          ease: "power3.inOut",
        },
        "<" // start at same time
      );

      // 4. Portrait rises and reveals gradually (Using hardware-accelerated properties)
      tl.to(
        portraitContainerRef.current,
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 1.3,
          ease: "power4.out",
        },
        "-=0.5"
      );

      // 5. Name marquee slides left to right in background
      tl.to(
        marqueeRef.current,
        {
          x: "0%",
          opacity: 0.04,
          duration: 1.1,
          ease: "power3.out",
        },
        "-=0.9"
      );

      // 6. Tagline fades in
      tl.to(
        taglineRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
        },
        "-=0.5"
      );

      // 7. Small pause for dramatic effect
      tl.to({}, { duration: 0.5 });
    });

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{ willChange: "opacity, background-color" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Marquee Text */}
      <div
        ref={marqueeRef}
        style={{ willChange: "transform, opacity" }}
        className="absolute w-full whitespace-nowrap text-[12vw] font-black tracking-tighter text-white select-none pointer-events-none text-center opacity-0"
      >
        AMAN SHARMA • AMAN SHARMA • AMAN SHARMA
      </div>

      {/* Portrait container in center */}
      <div
        ref={portraitContainerRef}
        style={{ willChange: "transform, opacity" }}
        className="absolute w-[280px] h-[350px] md:w-[350px] md:h-[437px] overflow-hidden rounded-lg shadow-2xl z-10 opacity-0"
      >
        <div className="relative w-full h-full">
          <Image
            src="/portrait.jpg"
            alt="Aman Sharma Portrait"
            fill
            priority
            sizes="(max-width: 768px) 280px, 350px"
            className="object-cover grayscale brightness-90 contrast-110"
          />
          {/* Subtle gradient overlay to blend portrait */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </div>
      </div>

      {/* Main text overlays */}
      <div className="absolute inset-x-0 bottom-[10%] md:bottom-[8%] z-20 flex flex-col items-center text-center px-6">
        <h1
          ref={nameRef}
          style={{ willChange: "transform, opacity, color" }}
          className="text-4xl md:text-7xl font-black tracking-widest text-center select-none uppercase mb-4"
        >
          AMAN SHARMA
        </h1>
        <p
          ref={taglineRef}
          style={{ willChange: "transform, opacity" }}
          className="text-sm md:text-lg text-gray-400 font-light max-w-md md:max-w-xl leading-relaxed opacity-0"
        >
          "Building technology that creates opportunities and impact."
        </p>
      </div>
    </div>
  );
}
