export default function About() {
  return (
    <section id="about" className="py-24 px-8 max-w-7xl mx-auto w-full relative">
      <div className="flex flex-col md:flex-row justify-between gap-16 relative z-10">

        {/* Left column */}
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold leading-tight tracking-wide uppercase mb-12">
            I DEVELOP <span className="text-white">INTELLIGENT AI AGENTS</span>
            <span className="block border-t border-gray-600 w-16 my-4" />
            AND FULL-STACK
            <br />WEB APPLICATIONS
          </h2>
          {/* Arrow SVG placeholder */}
          <div className="mt-8 ml-16">
            <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 10 Q 60 70 115 30 L 105 25 M 115 30 L 105 45" stroke="white" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
        </div>

        {/* Right column */}
        <div className="md:w-5/12 pt-4">
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            I am considered the top Webflow expert in India specializing in creating beautiful and functional websites, where we help businesses establish a strong online presence. To this day development is what makes me to explore techniques to find solutions that are appealing and efficient. Let me know if you have any questions or need assistance with your web design projects!
          </p>
          <button className="border border-white hover:bg-white hover:text-black transition-colors px-6 py-3 text-xs tracking-wider uppercase">
            Get In Touch
          </button>
        </div>

        {/* Vertical ABOUT watermark */}
        <div className="hidden lg:block absolute right-0 top-0 -translate-y-12 select-none pointer-events-none opacity-10 font-serif">
          <span className="text-[150px] leading-none" style={{ writingMode: 'vertical-rl' }}>ABOUT</span>
        </div>
      </div>

      {/* Expertise Row */}
      <div className="mt-32 flex flex-wrap items-center gap-6 z-10 relative">
        <span className="text-xs font-bold uppercase w-24 leading-tight">My Other<br />Experties</span>
        <div className="flex flex-wrap gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-xs">W</div>
          <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center font-bold text-white text-xs border border-gray-800">F</div>
          <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-black text-xs">JS</div>
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white text-xs">R</div>
          <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center font-bold text-white text-xs">5</div>
          <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center font-bold text-black text-xs">Z</div>
          <div className="w-10 h-10 rounded-full bg-yellow-600 flex items-center justify-center font-bold text-black text-xs">G</div>
        </div>
      </div>
    </section>
  );
}
