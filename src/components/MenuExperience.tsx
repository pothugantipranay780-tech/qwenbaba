"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Mandi", "Starters", "Platters", "Beverages"];

const menuItems = [
  { id: 1, name: "Ghee Roast Mutton Mandi", price: "₹800", category: "Mandi", desc: "Slow-cooked mutton with authentic spices." },
  { id: 2, name: "Juicy Chicken Mandi", price: "₹450", category: "Mandi", desc: "Tender chicken over aromatic rice." },
  { id: 3, name: "Fish Mandi", price: "₹500", category: "Mandi", desc: "Fresh fish grilled with Arabian herbs." },
  { id: 4, name: "Chicken 65", price: "₹250", category: "Starters", desc: "Spicy, deep-fried chicken starter." },
  { id: 5, name: "Mutton Ghee Roast Starter", price: "₹400", category: "Starters", desc: "Pan-roasted mutton in pure ghee." },
  { id: 6, name: "Family Mix Platter", price: "₹1500", category: "Platters", desc: "Assortment of chicken, mutton, and fish mandi." },
  { id: 7, name: "Arabian Mint Tea", price: "₹80", category: "Beverages", desc: "Refreshing traditional mint tea." },
  { id: 8, name: "Fresh Lime Soda", price: "₹60", category: "Beverages", desc: "Sweet or salted lime cooler." },
];

export function MenuExperience() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredMenu = activeCategory === "All"
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="relative py-32 bg-[#050505]">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-[#d4af37] text-sm uppercase tracking-widest font-semibold mb-4">Culinary Excellence</h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-white">The <span className="text-gradient-gold">Menu</span></h3>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#d4af37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredMenu.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group p-6 rounded-2xl glass border-white/5 hover:border-[#d4af37]/30 transition-colors"
              >
                <div className="flex justify-between items-start mb-2 border-b border-white/10 pb-4 border-dashed">
                  <h4 className="text-xl font-medium text-white group-hover:text-[#d4af37] transition-colors">{item.name}</h4>
                  <span className="text-lg font-medium text-[#d4af37] whitespace-nowrap ml-4">{item.price}</span>
                </div>
                <p className="text-white/50 text-sm font-light pt-2">{item.desc}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
