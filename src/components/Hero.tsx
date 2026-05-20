"use client";

import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate stable random values for particles
  // A simple pseudo-random generator based on index to avoid Math.random during render
  const particles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      left: ((i * 13) % 100),
      top: ((i * 27) % 100),
      duration: 3 + ((i * 7) % 4),
      delay: (i * 3) % 2,
    }));
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Dark Radial Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.15),transparent_70%)] blur-[100px]" />

        {/* Ambient Smoke/Fire Glow */}
        <div className="absolute bottom-0 left-0 right-0 h-[60vh] bg-gradient-to-t from-[#8b0000]/20 via-[#ff4500]/10 to-transparent blur-[120px]" />

        {/* Animated Spice Particles */}
        <div className="absolute inset-0 opacity-40">
          {particles.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#d4af37] rounded-full"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
              }}
              animate={{
                y: [0, -60, 0],
                x: [0, (i % 2 === 0 ? 30 : -30), 0],
                opacity: [0.1, 0.8, 0.1],
                scale: [1, 2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: particle.duration * 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: particle.delay
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 backdrop-blur-md mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
          <span className="text-xs font-medium text-[#d4af37] uppercase tracking-wider">Premium Arabian Dining</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-7xl lg:text-8xl font-medium tracking-tighter leading-tight mb-6"
        >
          <span className="block text-gradient-gold pb-2">Experience the Royal Taste</span>
          <span className="block text-white">of Authentic Mandi.</span>
          <span className="block text-2xl md:text-4xl text-white/80 mt-4 font-normal">అసలైన మండి యొక్క రాజ రుచిని ఆస్వాదించండి.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl text-white/60 max-w-2xl mx-auto mb-10 font-light"
        >
          Discover a cinematic culinary journey in Secunderabad. Over 500+ glowing reviews for our signature Ghee Roast & Juicy Chicken Mandi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#menu" className="interactive w-full sm:w-auto px-8 py-4 rounded-full bg-[#d4af37] text-black font-medium hover:bg-[#b5952f] hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2">
            Explore Menu
          </a>
          <a href="https://wa.me/916309667673" target="_blank" rel="noopener noreferrer" className="interactive w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-[#d4af37]/30 text-white font-medium hover:bg-[#d4af37]/10 transition-colors flex items-center justify-center gap-2 backdrop-blur-md">
            Order on WhatsApp
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-widest text-[#d4af37]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#d4af37] to-transparent" />
      </motion.div>
    </section>
  );
}
