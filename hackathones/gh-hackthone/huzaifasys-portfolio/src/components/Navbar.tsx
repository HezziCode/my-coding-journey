"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative px-5 sm:px-8 py-5 sm:py-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center justify-between">
        <div className="text-base sm:text-lg font-serif font-bold tracking-wide text-[#ffffff]">
          <Link href="/">Huzaifa Khan</Link>
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex gap-6 lg:gap-8 text-sm text-[#999999]">
          <Link href="#services" className="hover:text-[#ffffff] transition-colors">
            Services
          </Link>
          <Link href="#projects" className="hover:text-[#ffffff] transition-colors">
            Projects
          </Link>
          <Link href="#about" className="hover:text-[#ffffff] transition-colors">
            About
          </Link>
          <Link href="#contact" className="hover:text-[#ffffff] transition-colors">
            Contact
          </Link>
        </div>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <span
            className={`block w-6 h-px bg-[#ffffff] transition-all duration-300 ${
              isOpen ? "rotate-45 translate-y-[4px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#ffffff] transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#ffffff] transition-all duration-300 ${
              isOpen ? "-rotate-45 -translate-y-[4px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-60 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
        }`}
      >
        <div className="flex flex-col gap-4 py-4 border-t border-[#222222]">
          <Link
            href="#services"
            className="text-sm text-[#999999] hover:text-[#ffffff] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Services
          </Link>
          <Link
            href="#projects"
            className="text-sm text-[#999999] hover:text-[#ffffff] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Projects
          </Link>
          <Link
            href="#about"
            className="text-sm text-[#999999] hover:text-[#ffffff] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-sm text-[#999999] hover:text-[#ffffff] transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
