"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const showcaseItems = [
  {
    title: "Dark Luxury",
    subtitle: "Aesthetic",
    description: "Deep blacks, subtle gradients, and glowing accents create an atmosphere of premium exclusivity.",
    imageColor: "bg-neutral-900",
    glowColor: "shadow-[0_0_100px_rgba(255,255,255,0.05)]"
  },
  {
    title: "Cinematic",
    subtitle: "Storytelling",
    description: "Guide your users through a narrative experience with perfectly timed scroll animations.",
    imageColor: "bg-zinc-900",
    glowColor: "shadow-[0_0_100px_rgba(100,100,255,0.05)]"
  },
  {
    title: "Spatial",
    subtitle: "Interface",
    description: "Elements float in 3D space, providing depth and context to the information hierarchy.",
    imageColor: "bg-stone-900",
    glowColor: "shadow-[0_0_100px_rgba(255,100,100,0.05)]"
  }
];

export function Showcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !leftColRef.current || !rightColRef.current) return;

    // Desktop only scroll pinning for the visual section
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const texts = gsap.utils.toArray(".showcase-text");
      const images = gsap.utils.toArray(".showcase-image");

      // Pin the right column (images) while left column (text) scrolls
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: rightColRef.current,
        pinSpacing: false,
      });

      // Animate images based on text scroll position
      texts.forEach((text: unknown, i: number) => {
        ScrollTrigger.create({
          trigger: text as Element,
          start: "top center",
          end: "bottom center",
          onEnter: () => {
            gsap.to(images, { opacity: 0, scale: 0.95, duration: 0.5, ease: "power2.inOut" });
            gsap.to(images[i] as Element, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.inOut" });
          },
          onEnterBack: () => {
            gsap.to(images, { opacity: 0, scale: 0.95, duration: 0.5, ease: "power2.inOut" });
            gsap.to(images[i] as Element, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.inOut" });
          }
        });
      });

      return () => {
        ScrollTrigger.getAll().forEach(t => t.kill());
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="showcase" ref={containerRef} className="relative z-10 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row relative">

          {/* Left Column - Text Content */}
          <div ref={leftColRef} className="w-full md:w-1/2 py-[20vh] md:py-[40vh] relative z-10">
            {showcaseItems.map((item, i) => (
              <div
                key={i}
                className="showcase-text min-h-[60vh] md:min-h-[80vh] flex flex-col justify-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="text-5xl md:text-7xl font-medium tracking-tighter mb-2">
                    {item.title}
                  </h3>
                  <h4 className="text-5xl md:text-7xl font-medium tracking-tighter text-white/30 mb-8">
                    {item.subtitle}
                  </h4>
                  <p className="text-xl text-white/50 max-w-md leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>

                {/* Mobile Image (Hidden on Desktop) */}
                <div className="md:hidden mt-12 w-full aspect-square rounded-3xl overflow-hidden relative border border-white/10">
                  <div className={cn("absolute inset-0", item.imageColor)} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/20 tracking-widest text-sm uppercase">Visual Representation</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Pinned Images (Hidden on Mobile) */}
          <div
            ref={rightColRef}
            className="hidden md:flex w-1/2 h-screen sticky top-0 items-center justify-center"
          >
            <div className="relative w-full max-w-lg aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 glass-dark">
              {showcaseItems.map((item, i) => (
                <div
                  key={i}
                  className={cn(
                    "showcase-image absolute inset-0 flex items-center justify-center transition-all duration-700",
                    item.imageColor,
                    item.glowColor,
                    i === 0 ? "opacity-100 scale-100" : "opacity-0 scale-95"
                  )}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                  {/* Abstract shapes representing the product visual */}
                  <div className="relative w-3/4 h-3/4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md flex items-center justify-center shadow-2xl overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent opacity-50" />
                    <motion.div
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.02, 0.98, 1]
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="w-1/2 h-1/2 rounded-full bg-white/5 blur-2xl absolute"
                    />
                    <span className="text-white/20 tracking-widest text-sm uppercase relative z-10">Premium Asset</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
