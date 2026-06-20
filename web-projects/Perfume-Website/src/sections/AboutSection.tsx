"use client";

import { motion } from "framer-motion";
import Image from "next/image"; // Import Image component

const AboutSection = () => {
  return (
    <section
      className="relative py-16 md:py-24 text-white bg-cover bg-center" // Adjusted padding, removed px-4
      style={{ backgroundImage: 'url("/about-bg.png")' }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div> {/* Dark overlay */}
      <div className="container mx-auto text-center relative z-10 px-4"> {/* Added px-4 here */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed" // Adjusted mobile font size
        >
          At Huzen Perfumes, we believe that perfumes are more than just scents; they are expressions of one&apos;s individuality and style. Our passion for exquisite fragrances led us to curate a collection that captures the essence of diverse personalities, bringing you an unparalleled olfactory experience.
        </motion.p>
      </div>
      {/* Full width image below the paragraph */}
      <div className="w-full mt-12 md:mt-16 relative z-10"> {/* Adjusted margin-top */}
        <Image
          src="/about-middle.png"
          alt="Perfumes"
          width={1920}
          height={500}
          layout="responsive"
          objectFit="cover"
          className="w-full"
        />
      </div>
    </section>
  );
};

export default AboutSection;