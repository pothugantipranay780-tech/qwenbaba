"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section id="about" ref={containerRef} className="relative py-32 overflow-hidden bg-black">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-[#d4af37] text-sm uppercase tracking-widest font-semibold">Our Story / మా కథ</h2>
              <h3 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                An Authentic <br/> <span className="text-gradient-gold">Arabian Experience</span>
              </h3>
            </div>

            <p className="text-lg text-white/60 leading-relaxed font-light">
              Located in the heart of Secunderabad, Hardilka Mandi brings the royal flavors of Arabia to your table. We pride ourselves on using premium ingredients, authentic spices, and traditional slow-cooking methods to craft the perfect Mandi.<br/><br/>
              సికింద్రాబాద్ నడిబొడ్డున ఉన్న హర్దిల్క మంది, అరేబియా యొక్క రాజ రుచులను మీ ముందుకు తీసుకువస్తుంది.
            </p>

            <p className="text-lg text-white/60 leading-relaxed font-light">
              Whether you are craving our signature Ghee Roast Mutton or the classic Juicy Chicken Mandi, every dish is a celebration of taste designed to be shared with family and friends.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-medium text-white mb-1">4.5<span className="text-[#d4af37]">★</span></div>
                <div className="text-xs text-white/50 uppercase tracking-wider">Rating</div>
              </div>
              <div>
                <div className="text-3xl font-medium text-white mb-1">500+</div>
                <div className="text-xs text-white/50 uppercase tracking-wider">Reviews</div>
              </div>
              <div>
                <div className="text-3xl font-medium text-white mb-1">100%</div>
                <div className="text-xs text-white/50 uppercase tracking-wider">Authentic</div>
              </div>
            </div>
          </motion.div>

          {/* Abstract/Parallax Imagery placeholder (will use gradients until more images are available) */}
          <div className="relative h-[600px] w-full rounded-2xl overflow-hidden glass-dark border border-white/10">
            <motion.div style={{ y: y1 }} className="absolute -inset-[20%] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.2),transparent_70%)] blur-[50px] mix-blend-screen" />
            <motion.div style={{ y: y2 }} className="absolute -inset-[20%] bg-[radial-gradient(ellipse_at_top_right,rgba(139,0,0,0.3),transparent_50%)] blur-[50px] mix-blend-screen" />

            {/* Elegant placeholder text inside the frame */}
            <div className="absolute inset-0 flex items-center justify-center text-white/20 text-2xl font-light tracking-widest uppercase">
              Taste the Tradition
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
