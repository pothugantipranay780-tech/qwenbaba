"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "The attention to detail is staggering. It feels less like a website and more like a native app experience.",
    author: "Elena R.",
    role: "Design Director",
  },
  {
    quote: "Incredible performance. The smooth scrolling and micro-interactions create a truly immersive environment.",
    author: "Marcus T.",
    role: "Frontend Engineer",
  },
  {
    quote: "Aura sets a new standard for web design. The cinematic feel is unmatched by anything else on the market.",
    author: "Sarah L.",
    role: "Creative Lead",
  },
  {
    quote: "We saw a 40% increase in user engagement after switching to this architecture. It's visually stunning.",
    author: "David K.",
    role: "Product Manager",
  },
  {
    quote: "The glassmorphism effects combined with fluid animations make every interaction a joy.",
    author: "Jenny W.",
    role: "UX Researcher",
  },
];

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="w-[350px] md:w-[450px] shrink-0 p-8 rounded-3xl border border-white/10 glass-dark flex flex-col gap-6 mx-4 hover:border-white/20 transition-colors duration-300">
      <div className="flex gap-1 text-white/40">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
      <p className="text-lg text-white/80 leading-relaxed font-light flex-grow">
        &quot;{testimonial.quote}&quot;
      </p>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium border border-white/5">
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <div className="font-medium text-sm">{testimonial.author}</div>
          <div className="text-xs text-white/40">{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative py-32 z-10 overflow-hidden bg-black">
      <div className="container mx-auto px-6 mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">
            Loved by <span className="text-white/40">Visionaries.</span>
          </h2>
          <p className="text-white/50 text-lg">
            Join thousands of creators who are already building the future of the web with our premium architecture.
          </p>
        </motion.div>
      </div>

      {/* Infinite Carousel Container */}
      <div className="relative flex overflow-hidden w-full group mask-image-linear">

        {/* Track 1 */}
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            ease: "linear",
            duration: 40,
            repeat: Infinity
          }}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={`t1-${i}`} testimonial={t} />
          ))}
          {/* Duplicate for seamless loop if items are few */}
          {testimonials.map((t, i) => (
            <TestimonialCard key={`t1-dup-${i}`} testimonial={t} />
          ))}
        </motion.div>

        {/* Track 2 (absolute positioned to follow Track 1 seamlessly) */}
        <motion.div
          className="flex whitespace-nowrap absolute top-0 left-[100%]"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            ease: "linear",
            duration: 40,
            repeat: Infinity
          }}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={`t2-${i}`} testimonial={t} />
          ))}
          {testimonials.map((t, i) => (
            <TestimonialCard key={`t2-dup-${i}`} testimonial={t} />
          ))}
        </motion.div>

      </div>

      {/* CSS for Edge Fading */}
      <style dangerouslySetInnerHTML={{__html: `
        .mask-image-linear {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}} />
    </section>
  );
}
