"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    description: "Perfect for individuals and small projects.",
    price: { monthly: 29, annual: 24 },
    features: [
      "Access to all basic components",
      "Standard animations",
      "Community support",
      "1 project limit"
    ],
    popular: false,
  },
  {
    name: "Pro",
    description: "For professionals requiring premium motion design.",
    price: { monthly: 99, annual: 79 },
    features: [
      "Everything in Starter",
      "Premium micro-interactions",
      "Advanced GSAP scroll effects",
      "Priority email support",
      "Unlimited projects"
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Custom solutions for large scale applications.",
    price: { monthly: 299, annual: 249 },
    features: [
      "Everything in Pro",
      "Custom 3D components",
      "Dedicated account manager",
      "SLA guarantee",
      "Custom integration support"
    ],
    popular: false,
  }
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="relative py-32 z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">
            Simple, Transparent <span className="text-white/40">Pricing.</span>
          </h2>
          <p className="text-white/50 text-lg mb-8">
            Invest in design that sets you apart. Choose the plan that best fits your needs.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={cn("text-sm transition-colors", !annual ? "text-white" : "text-white/50")}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className="relative w-14 h-8 rounded-full bg-white/10 border border-white/20 p-1 transition-colors hover:bg-white/20"
            >
              <motion.div
                className="w-6 h-6 rounded-full bg-white"
                animate={{ x: annual ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={cn("text-sm flex items-center gap-2 transition-colors", annual ? "text-white" : "text-white/50")}>
              Annually
              <span className="text-[10px] uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded-full text-white/80 border border-white/10">Save 20%</span>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "relative p-8 rounded-[2rem] border flex flex-col transition-all duration-300",
                plan.popular
                  ? "bg-white/[0.03] border-white/30"
                  : "bg-black/50 border-white/10 hover:border-white/20 glass-dark"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-white text-black text-xs font-medium uppercase tracking-wider py-1 px-3 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Animated Border Glow for Popular Plan */}
              {plan.popular && (
                <div className="absolute inset-0 rounded-[2rem] border border-white/20 opacity-50 pointer-events-none"
                     style={{ maskImage: "radial-gradient(circle at 50% 0%, black, transparent 70%)", WebkitMaskImage: "radial-gradient(circle at 50% 0%, black, transparent 70%)" }} />
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-medium mb-2">{plan.name}</h3>
                <p className="text-white/50 text-sm min-h-[40px]">{plan.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-5xl font-medium tracking-tighter">
                  $<AnimatePresence mode="popLayout">
                    <motion.span
                      key={annual ? plan.price.annual : plan.price.monthly}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      {annual ? plan.price.annual : plan.price.monthly}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="text-white/40">/mo</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/70">
                    <div className="mt-0.5 w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/5">
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={cn(
                "interactive w-full py-4 rounded-full font-medium transition-all duration-300",
                plan.popular
                  ? "bg-white text-black hover:scale-[1.02] active:scale-[0.98]"
                  : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
              )}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
