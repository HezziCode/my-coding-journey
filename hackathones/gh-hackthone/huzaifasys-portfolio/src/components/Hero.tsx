import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative px-5 sm:px-8 pt-4 sm:pt-8 pb-16 sm:pb-24 max-w-7xl mx-auto w-full overflow-hidden">
      {/* ===== MOBILE LAYOUT (below md) ===== */}
      <div className="md:hidden">
        {/* Name + Image overlap area */}
        <div className="relative w-full" style={{ minHeight: "280px" }}>
          {/* Name text - positioned so "AN" of KHAN overlaps image */}
          <div className="relative z-20 pointer-events-none">
            <h1 className="font-serif text-[#ffffff] leading-[0.85] font-bold">
              <span className="block text-[44px] sm:text-[56px] tracking-tight">
                HUZAIFA
              </span>
              <span className="block text-[44px] sm:text-[56px] tracking-tight ml-[15%] -mt-1">
                KHAN
              </span>
            </h1>
          </div>

          {/* Profile image - positioned to the right, overlapping with "AN" */}
          <div className="absolute top-0 right-0 z-10 w-[58%] sm:w-[55%] h-full">
            <Image
              src="/profile.jpg"
              alt="Huzaifa Khan - Developer"
              width={600}
              height={400}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-6 flex items-center gap-2">
          <div className="flex flex-col items-center">
            <span className="text-[9px] uppercase font-bold tracking-[0.15em] leading-tight text-[#ffffff]">
              Scroll
            </span>
            <span className="text-[9px] uppercase font-bold tracking-[0.15em] leading-tight text-[#ffffff]">
              Down
            </span>
          </div>
          <div className="w-px h-10 bg-[#ffffff] relative">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 border-r border-b border-[#ffffff] transform rotate-45 translate-y-1/2" />
          </div>
        </div>

        {/* DEVELOPER subtitle */}
        <div className="mt-6 flex justify-center sm:justify-end">
          <h2 className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-[#ffffff] font-bold">
            DEVELOPER
          </h2>
        </div>

        {/* Description Section */}
        <div className="mt-10 sm:mt-14 flex flex-col gap-8">
          <div>
            <h3 className="font-serif text-[22px] sm:text-[28px] text-[#ffffff] leading-[1.15] font-bold uppercase">
              I develop intelligent AI agents
              <br />
              <span className="inline-flex items-center gap-3">
                <span className="inline-block w-8 sm:w-12 h-px bg-[#999999]" />
                and full-stack
              </span>
              <br />
              web applications
            </h3>
            <div className="mt-4 flex justify-end pr-4">
              <svg width="50" height="35" viewBox="0 0 60 40" fill="none" className="text-[#ffffff]">
                <path d="M2 20C2 20 40 20 50 20" stroke="currentColor" strokeWidth="1.5" />
                <path d="M42 12L50 20L42 28" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M30 2C30 2 50 12 50 20C50 28 30 38 30 38" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-[#999999] text-sm leading-relaxed">
              I am considered a top developer specializing in creating beautiful and functional websites, where I help businesses establish a strong online presence. To this day development is what makes me explore techniques to find solutions that are appealing and efficient. Let me know if you have any questions or need assistance with your web design projects!
            </p>
            <div>
              <a
                href="#contact"
                className="inline-block border border-[#ffffff] text-[#ffffff] px-6 py-3 text-xs sm:text-sm uppercase tracking-widest hover:bg-[#ffffff] hover:text-[#0a0a0a] transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== TABLET LAYOUT (md to lg) ===== */}
      <div className="hidden md:block lg:hidden">
        {/* Name + Image overlap area */}
        <div className="relative w-full" style={{ minHeight: "380px" }}>
          {/* Name text */}
          <div className="relative z-20 pointer-events-none">
            <h1 className="font-serif text-[#ffffff] leading-[0.85] font-bold">
              <span className="block text-[80px] tracking-tight">
                HUZAIFA
              </span>
              <span className="block text-[80px] tracking-tight ml-[18%] -mt-2">
                KHAN
              </span>
            </h1>
          </div>

          {/* Profile image */}
          <div className="absolute top-0 right-0 z-10 w-[52%] h-full">
            <Image
              src="/profile.jpg"
              alt="Huzaifa Khan - Developer"
              width={700}
              height={500}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Scroll Down */}
        <div className="absolute left-8 top-[260px] flex flex-col items-center gap-3">
          <span className="text-[9px] uppercase font-bold tracking-[0.15em] leading-tight text-[#ffffff] text-center">
            Scroll<br />Down
          </span>
          <div className="w-px h-12 bg-[#ffffff] relative">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 border-r border-b border-[#ffffff] transform rotate-45 translate-y-1/2" />
          </div>
        </div>

        {/* DEVELOPER subtitle */}
        <div className="flex justify-end w-full mt-3 pr-6">
          <h2 className="font-serif text-3xl tracking-[0.25em] text-[#ffffff] font-bold">
            DEVELOPER
          </h2>
        </div>

        {/* Description */}
        <div className="mt-16 flex flex-row gap-10">
          <div className="w-1/2">
            <h3 className="font-serif text-[28px] text-[#ffffff] leading-[1.15] font-bold uppercase">
              I develop intelligent AI agents
              <br />
              <span className="inline-flex items-center gap-3">
                <span className="inline-block w-10 h-px bg-[#999999]" />
                and full-stack
              </span>
              <br />
              web applications
            </h3>
            <div className="mt-5 flex justify-end pr-6">
              <svg width="55" height="38" viewBox="0 0 60 40" fill="none" className="text-[#ffffff]">
                <path d="M2 20C2 20 40 20 50 20" stroke="currentColor" strokeWidth="1.5" />
                <path d="M42 12L50 20L42 28" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M30 2C30 2 50 12 50 20C50 28 30 38 30 38" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          </div>

          <div className="w-1/2 flex flex-col gap-6">
            <p className="text-[#999999] text-sm leading-relaxed">
              I am considered a top developer specializing in creating beautiful and functional websites, where I help businesses establish a strong online presence. To this day development is what makes me explore techniques to find solutions that are appealing and efficient. Let me know if you have any questions or need assistance with your web design projects!
            </p>
            <div>
              <a
                href="#contact"
                className="inline-block border border-[#ffffff] text-[#ffffff] px-7 py-3 text-sm uppercase tracking-widest hover:bg-[#ffffff] hover:text-[#0a0a0a] transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== DESKTOP LAYOUT (lg and above) ===== */}
      <div className="hidden lg:block">
        {/* Name + Image overlap area */}
        <div className="relative w-full" style={{ minHeight: "500px" }}>
          {/* Large Name Text - "HUZAIFA" left, "KHAN" shifted right so "AN" overlaps the image */}
          <div className="relative z-20 pointer-events-none">
            <h1 className="font-serif text-[#ffffff] leading-[0.85]">
              <span className="block text-[120px] xl:text-[150px] 2xl:text-[170px] tracking-tight font-bold">
                HUZAIFA
              </span>
              <span className="block text-[120px] xl:text-[150px] 2xl:text-[170px] tracking-tight font-bold ml-[18%] xl:ml-[20%] -mt-3">
                KHAN
              </span>
            </h1>
          </div>

          {/* Profile Image - positioned so "AN" of KHAN goes into it */}
          <div className="absolute top-0 right-0 z-10 w-[50%] xl:w-[48%] h-full">
            <Image
              src="/profile.jpg"
              alt="Huzaifa Khan - Developer"
              width={800}
              height={600}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute left-8 top-[340px] xl:top-[380px] flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase font-bold tracking-[0.15em] leading-tight text-[#ffffff] text-center">
            Scroll<br />Down
          </span>
          <div className="w-px h-14 bg-[#ffffff] relative">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 border-r border-b border-[#ffffff] transform rotate-45 translate-y-1/2" />
          </div>
        </div>

        {/* DEVELOPER subtitle */}
        <div className="flex justify-end w-full mt-2 pr-6 xl:pr-16">
          <h2 className="font-serif text-4xl xl:text-5xl 2xl:text-6xl tracking-[0.25em] text-[#ffffff] font-bold">
            DEVELOPER
          </h2>
        </div>

        {/* Description Section */}
        <div className="mt-20 xl:mt-28 flex flex-row gap-12 xl:gap-20">
          {/* Left - Statement */}
          <div className="w-1/2">
            <h3 className="font-serif text-3xl xl:text-4xl 2xl:text-5xl text-[#ffffff] leading-[1.15] font-bold uppercase">
              I develop intelligent AI agents
              <br />
              <span className="inline-flex items-center gap-4">
                <span className="inline-block w-12 xl:w-16 h-px bg-[#999999]" />
                and full-stack
              </span>
              <br />
              web applications
            </h3>
            {/* Arrow */}
            <div className="mt-6 flex justify-end pr-8 xl:pr-12">
              <svg width="60" height="40" viewBox="0 0 60 40" fill="none" className="text-[#ffffff]">
                <path d="M2 20C2 20 40 20 50 20" stroke="currentColor" strokeWidth="1.5" />
                <path d="M42 12L50 20L42 28" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M30 2C30 2 50 12 50 20C50 28 30 38 30 38" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          </div>

          {/* Right - Description + CTA */}
          <div className="w-1/2 flex flex-col gap-8">
            <p className="text-[#999999] text-sm leading-relaxed max-w-md">
              I am considered a top developer specializing in creating beautiful and functional websites, where I help businesses establish a strong online presence. To this day development is what makes me explore techniques to find solutions that are appealing and efficient. Let me know if you have any questions or need assistance with your web design projects!
            </p>
            <div>
              <a
                href="#contact"
                className="inline-block border border-[#ffffff] text-[#ffffff] px-8 py-3 text-sm uppercase tracking-widest hover:bg-[#ffffff] hover:text-[#0a0a0a] transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>

        {/* Large ABOUT text - decorative */}
        <div
          className="absolute right-0 top-[60%] text-[120px] font-serif font-bold tracking-widest text-[#1c1c1c] select-none pointer-events-none"
          style={{ writingMode: "vertical-rl" }}
        >
          ABOUT
        </div>
      </div>
    </section>
  );
}
