"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

function AnimatedCounter({ value, suffix = "", duration = 2 }: { value: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const incrementTime = (duration * 1000) / end;

    // For large numbers, step by a larger amount
    const step = end > 100 ? Math.ceil(end / 100) : 1;

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime * step);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

const stats = [
  { label: "Performance Score", value: 100, suffix: "%" },
  { label: "Frames Per Second", value: 60, suffix: "+" },
  { label: "Design Iterations", value: 450, suffix: "+" },
];

export function Statistics() {
  return (
    <section id="statistics" className="relative py-32 z-10 overflow-hidden">
      <div className="container mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Stats Numbers */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">
                Engineered for <span className="text-white/40">Speed.</span>
              </h2>
              <p className="text-white/50 text-lg">
                We don&apos;t compromise on performance. Every animation, transition, and interaction is heavily optimized to maintain an uncompromising user experience.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col"
                >
                  <div className="text-4xl md:text-5xl font-medium tracking-tighter mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-white/40 uppercase tracking-widest font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-video md:aspect-[4/3] rounded-3xl border border-white/10 glass-dark overflow-hidden p-6 md:p-8 flex flex-col"
          >
            {/* Dashboard Header */}
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-xs text-white/30 uppercase tracking-widest">System Analytics</div>
            </div>

            {/* Stylized Chart Area */}
            <div className="flex-grow relative flex items-end justify-between gap-2 md:gap-4 mt-auto">
              {[40, 65, 45, 80, 55, 90, 70, 100].map((height, i) => (
                <div key={i} className="relative w-full group h-full flex items-end">
                  {/* Chart Bar */}
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      "w-full rounded-t-sm relative overflow-hidden transition-all duration-300",
                      i === 7 ? "bg-white" : "bg-white/10 group-hover:bg-white/20"
                    )}
                  >
                    {/* Inner gradient glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20" />
                  </motion.div>

                  {/* Hover tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-white/50 bg-black/80 px-2 py-1 rounded border border-white/10 whitespace-nowrap pointer-events-none">
                    Data Point {i + 1}
                  </div>
                </div>
              ))}

              {/* Animated SVG line chart overlay */}
              <svg className="absolute inset-0 w-full h-full preserve-3d pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                <motion.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                  d="M 0 60 L 14 35 L 28 55 L 42 20 L 56 45 L 70 10 L 84 30 L 100 0"
                  fill="none"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="0.5"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Glow effect for line */}
                <motion.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                  d="M 0 60 L 14 35 L 28 55 L 42 20 L 56 45 L 70 10 L 84 30 L 100 0"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="2"
                  filter="blur(4px)"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/5 blur-[100px] rounded-full pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
