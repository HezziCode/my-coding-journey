"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center md:items-start text-center md:text-left font-satoshi"
          >
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Elevate Your Spirit with Victory Scented Fragrances!
            </h1>
            <p className="text-base md:text-lg text-gray-300 mb-8">
              Shop now and embrace the sweet smell of victory with Local Face.
            </p>
            <Link href="/collections">
              <motion.button
                className="bg-[#A56C41] text-white font-bold py-2 px-6 rounded-lg hover:bg-[#8E5A35] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Shop Now
              </motion.button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center"
          >
            <Image
              src="/hero-sec-perfume.png"
              alt="Victory Scented Fragrance"
              width={300}
              height={400}
              style={{ objectFit: "contain" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;