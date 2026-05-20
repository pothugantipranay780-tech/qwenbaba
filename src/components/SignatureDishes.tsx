"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const signatureDishes = [
  {
    title: "Ghee Roast Mutton Mandi",
    description: "Our crown jewel. Tender, slow-cooked mutton roasted in pure ghee with authentic Arabian spices over fragrant aromatic rice.",
    price: "₹800",
    image: "/images/mandi-platter.png"
  },
  {
    title: "Juicy Chicken Mandi",
    description: "Perfectly spiced, incredibly juicy chicken served over a bed of traditional Mandi rice. A family favorite.",
    price: "₹450",
    image: "/images/mandi-platter.png" // Reusing the platter image for now, can be updated later
  }
];

export function SignatureDishes() {
  return (
    <section id="signature-dishes" className="relative py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.05),transparent_70%)]" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-[#d4af37] text-sm uppercase tracking-widest font-semibold mb-4">Masterpieces</h2>
          <h3 className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-6">Signature <span className="text-gradient-gold">Dishes</span></h3>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">The absolute best of Hardilka Mandi. Prepared with passion, served with pride.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {signatureDishes.map((dish, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 glass-dark hover:border-[#d4af37]/30 transition-all duration-500"
            >
              <div className="relative h-[400px] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                <Image
                  src={dish.image}
                  alt={dish.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                />

                {/* Floating particle effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 mix-blend-screen bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.2),transparent_50%)]" />
              </div>

              <div className="relative z-30 p-8 -mt-20">
                <div className="flex justify-between items-end mb-4">
                  <h4 className="text-2xl font-medium text-white">{dish.title}</h4>
                  <span className="text-xl font-medium text-[#d4af37]">{dish.price}</span>
                </div>
                <p className="text-white/60 font-light leading-relaxed mb-6">
                  {dish.description}
                </p>
                <button className="text-sm font-medium uppercase tracking-wider text-white hover:text-[#d4af37] transition-colors flex items-center gap-2">
                  Order Now <span className="text-[#d4af37] group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
