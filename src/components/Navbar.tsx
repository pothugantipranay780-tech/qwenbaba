"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-black/50 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-xl font-medium tracking-tight text-gradient-gold">
          Hardilka Mandi
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <Link href="#about" className="hover:text-[#d4af37] transition-colors">Our Story</Link>
          <Link href="#signature-dishes" className="hover:text-[#d4af37] transition-colors">Signatures</Link>
          <Link href="#menu" className="hover:text-[#d4af37] transition-colors">Menu</Link>
          <Link href="#gallery" className="hover:text-[#d4af37] transition-colors">Gallery</Link>
          <Link href="#reviews" className="hover:text-[#d4af37] transition-colors">Reviews</Link>
        </nav>
        <button className="px-5 py-2 rounded-full bg-[#d4af37] text-black text-sm font-medium hover:bg-[#b5952f] hover:scale-105 transition-all active:scale-95">
          Order Now
        </button>
      </div>
    </motion.header>
  );
}
