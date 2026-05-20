"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Reusing the platter image to simulate a masonry gallery layout
const galleryImages = [
  { src: "/images/mandi-platter.png", alt: "Mandi Platter 1", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/mandi-platter.png", alt: "Mandi Platter 2", span: "md:col-span-1 md:row-span-1" },
  { src: "/images/mandi-platter.png", alt: "Mandi Platter 3", span: "md:col-span-1 md:row-span-1" },
  { src: "/images/mandi-platter.png", alt: "Mandi Platter 4", span: "md:col-span-2 md:row-span-1" },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-32 bg-black">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-[#d4af37] text-sm uppercase tracking-widest font-semibold mb-4">Visual Taste</h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-6">The <span className="text-gradient-gold">Gallery</span></h3>
          <p className="text-white/50 max-w-xl mx-auto text-sm font-light">A glimpse into the cinematic dining experience awaiting you at Hardilka Mandi.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative overflow-hidden rounded-xl group ${img.span} h-64 md:h-auto`}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
              />
              {/* Subtle gold overlay on hover */}
              <div className="absolute inset-0 bg-[#d4af37]/0 group-hover:bg-[#d4af37]/10 transition-colors duration-500 z-20 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
