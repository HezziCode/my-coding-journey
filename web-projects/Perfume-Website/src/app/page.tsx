"use client";

import Image from "next/image";
import Hero from "@/sections/Hero";
import Gallery from "@/sections/Gallery";
import ValuesSection from "@/sections/ValuesSection"; // Import the new section
import Faq from "@/sections/Faq";
import Link from "next/link"; // Import Link for the button

export default function Home() {
  return (
    <main>
      <Hero />
      <ValuesSection />
      <Gallery />
      <section
        className="relative max-w-7xl mx-auto h-[300px] md:h-[400px] my-16 flex items-center bg-contain bg-no-repeat bg-center rounded-lg overflow-hidden"
        style={{ backgroundImage: 'url("/middle-image.png")' }}
      >
        <div className="container mx-auto px-16 z-10 text-white">
          <div className="max-w-lg text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Perfume Year-End Sale!
              <br />
              Up to 50% OFF
            </h2>
            <p className="text-base md:text-lg mb-8">
              Discover an exquisite collection of premium perfumes at unbelievable prices during our exclusive Perfume Sale!
            </p>
            <Link href="/collections">
              <button
                className="bg-[#A56C41] text-white font-bold py-2 px-6 rounded-lg hover:bg-[#8E5A35] transition-colors"
              >
                Know More
              </button>
            </Link>
          </div>
        </div>
      </section>
      <Faq />
    </main>
  );
}
