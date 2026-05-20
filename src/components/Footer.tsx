export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/[0.02] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-8 md:mb-0">
          <span className="text-2xl font-medium tracking-tight">Aura.</span>
          <p className="text-white/50 text-sm mt-2 max-w-xs">
            Designing the future, one pixel at a time. The ultimate cinematic experience.
          </p>
        </div>

        <div className="flex gap-8 text-sm text-white/50">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">Dribbble</a>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 text-center text-white/30 text-xs">
        &copy; {new Date().getFullYear()} Aura Inc. All rights reserved.
      </div>
    </footer>
  );
}
