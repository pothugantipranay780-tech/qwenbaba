"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Layers, Zap, MousePointerClick, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Fluid Motion",
    description: "Apple-level smooth animations that make every interaction feel natural and responsive.",
    icon: Zap,
    color: "from-blue-500/20 to-purple-500/20",
  },
  {
    title: "Glassmorphism",
    description: "Subtle depth and blur effects that create a premium, layered visual hierarchy.",
    icon: Layers,
    color: "from-emerald-500/20 to-cyan-500/20",
  },
  {
    title: "Micro-interactions",
    description: "Handcrafted hover states and custom cursors that elevate the user experience.",
    icon: MousePointerClick,
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "GPU Optimized",
    description: "High FPS animations that run flawlessly without lag or jitter on any device.",
    icon: Cpu,
    color: "from-pink-500/20 to-rose-500/20",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0], index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt Effect
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        rotateX: rotateX,
        rotateY: rotateY,
      }}
      className={cn(
        "interactive relative group p-8 rounded-3xl border border-white/10 glass-dark overflow-hidden transition-all duration-300",
        isHovered ? "border-white/30" : ""
      )}
    >
      {/* Dynamic Gradient Background on Hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn("absolute inset-0 bg-gradient-to-br opacity-50", feature.color)}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col h-full pointer-events-none">
        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-500">
          <feature.icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl font-medium mb-3">{feature.title}</h3>
        <p className="text-white/50 leading-relaxed flex-grow">
          {feature.description}
        </p>
      </div>

      {/* Glossy Reflection Overlay */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/0 via-white/[0.05] to-white/0 pointer-events-none" />
    </motion.div>
  );
}

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section id="features" ref={sectionRef} className="relative py-32 md:py-48 z-10">
      <div className="container mx-auto px-6">
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="text-center max-w-3xl mx-auto mb-20 md:mb-32"
        >
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
            Meticulously Crafted.
            <br />
            <span className="text-white/40">Down to the pixel.</span>
          </h2>
          <p className="text-lg text-white/50">
            Every component is designed with obsessive attention to detail,
            ensuring a seamless and emotional experience for your users.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 perspective-1000">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
