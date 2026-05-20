"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export function LocationContact() {
  return (
    <section id="location" className="relative py-32 bg-[#050505]">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-[#d4af37] text-sm uppercase tracking-widest font-semibold mb-4">Visit Us</h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-white">Location & <span className="text-gradient-gold">Contact</span></h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-dark border border-white/10 rounded-3xl p-10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.1),transparent_50%)]" />

            <div className="relative z-10 space-y-10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#d4af37]/10 rounded-full text-[#d4af37]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-white mb-2">Location</h4>
                  <p className="text-white/60 font-light leading-relaxed">
                    Balaji Nagar Main Rd, beside VRO office,<br/>
                    Mohanrao Colony, Jawahar Nagar,<br/>
                    Sainikpuri, Secunderabad, Telangana 500087
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#d4af37]/10 rounded-full text-[#d4af37]">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-white mb-2">Reservations & Takeaway</h4>
                  <p className="text-white/60 font-light mb-2">+91 63096 67673</p>
                  <a href="https://wa.me/916309667673" target="_blank" rel="noopener noreferrer" className="text-sm text-[#d4af37] hover:text-white transition-colors underline underline-offset-4">Order via WhatsApp</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#d4af37]/10 rounded-full text-[#d4af37]">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-white mb-2">Opening Hours</h4>
                  <p className="text-white/60 font-light">Monday - Sunday</p>
                  <p className="text-[#d4af37] font-medium mt-1">12:00 PM - 11:30 PM</p>
                </div>
              </div>

              <button className="w-full py-4 rounded-full bg-[#d4af37] text-black font-medium hover:bg-[#b5952f] transition-all flex items-center justify-center gap-2 group">
                <Navigation className="w-4 h-4 group-hover:animate-bounce" /> Get Directions
              </button>
            </div>
          </motion.div>

          {/* Map Embed Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[500px] w-full rounded-3xl overflow-hidden glass-dark border border-white/10 relative grayscale hover:grayscale-0 transition-all duration-1000"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.021008779693!2d78.56303217592966!3d17.50650999937088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b4d83ea4e17%3A0xcb1b6eb196556157!2sHardilka%20Mandi%20and%20Family%20Restaurant!5e0!3m2!1sen!2sin!4v1716212173111!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hardilka Mandi Map"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
