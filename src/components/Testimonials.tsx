"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Great experience, The ghee roast Mandi, Juicy chicken Mandi. Best in Secunderabad hands down.",
    author: "Rahul S.",
    role: "Local Guide",
  },
  {
    quote: "The service is unmatched. The food is absolutely amazing. Highly recommend the family platters.",
    author: "Priya M.",
    role: "Food Blogger",
  },
  {
    quote: "Authentic Arabian flavors. The ambiance is premium and the mutton is cooked to perfection.",
    author: "Ahmed K.",
    role: "Regular Customer",
  },
  {
    quote: "Loved the cinematic feel of the place! The Ghee Roast Mutton is an absolute must-try.",
    author: "Vikram R.",
    role: "Local Guide",
  },
  {
    quote: "Perfect place for a family dinner. The staff is polite, and the juicy chicken mandi is delicious.",
    author: "Sneha P.",
    role: "Verified Diner",
  },
];

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="w-[350px] md:w-[450px] shrink-0 p-8 rounded-3xl border border-[#d4af37]/10 glass-dark flex flex-col gap-6 mx-4 hover:border-[#d4af37]/30 hover:bg-white/5 transition-all duration-500">
      <div className="flex gap-1 text-[#d4af37]">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
      <p className="text-lg text-white/80 leading-relaxed font-light flex-grow">
        &quot;{testimonial.quote}&quot;
      </p>
      <div className="flex items-center gap-4 border-t border-white/5 pt-4">
        <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 flex items-center justify-center text-sm font-medium border border-[#d4af37]/30 text-[#d4af37]">
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <div className="font-medium text-sm text-white">{testimonial.author}</div>
          <div className="text-xs text-[#d4af37]/70">{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="reviews" className="relative py-32 z-10 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.05),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 mb-16 md:mb-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-[#d4af37] text-sm uppercase tracking-widest font-semibold mb-4">500+ Google Reviews</h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight mb-4 text-white">
            Words from our <span className="text-gradient-gold">Guests.</span>
          </h3>
          <p className="text-white/50 text-lg font-light">
            Don&apos;t just take our word for it. Discover what our patrons say about their authentic dining experience.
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
