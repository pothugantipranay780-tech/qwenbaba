export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/[0.02] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="mb-8 md:mb-0">
          <span className="text-2xl font-medium tracking-tight text-gradient-gold">Hardilka Mandi</span>
          <p className="text-white/50 text-sm mt-2 max-w-sm">
            Premium Arabian Dining Experience in Secunderabad.<br/>
            Balaji Nagar Main Rd, beside VRO office, Mohanrao Colony.
          </p>
          <p className="text-white/50 text-sm mt-2 font-mono">
            +91 63096 67673
          </p>
        </div>

        <div className="flex gap-8 text-sm text-white/50">
          <a href="#" className="hover:text-[#d4af37] transition-colors">WhatsApp Order</a>
          <a href="#" className="hover:text-[#d4af37] transition-colors">Directions</a>
          <a href="#" className="hover:text-[#d4af37] transition-colors">Google Reviews</a>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 text-center text-white/30 text-xs">
        &copy; {new Date().getFullYear()} Hardilka Mandi & Family Restaurant. All rights reserved.
      </div>
    </footer>
  );
}
