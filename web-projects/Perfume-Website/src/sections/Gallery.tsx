"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { perfumes } from "@/lib/data";

const Gallery = () => {
  return (
    <section className="py-12 px-4 text-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-[#AB572D]"
          >
            Discover Your Signature Scent
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-lg mb-8 max-w-2xl mx-auto"
          >
            Timeless fragrances crafted with the finest notes delicate, bold, unforgettable.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/collections" className="bg-white text-black font-bold py-2 px-6 rounded-full hover:bg-opacity-80 transition-colors w-full sm:w-auto">
              Shop Collections
            </Link>
            <Link href="/about" className="border border-white text-white font-bold py-2 px-6 rounded-full hover:bg-white hover:text-black transition-colors w-full sm:w-auto">
              Learn Our Story
            </Link>
          </motion.div>
        </div>

        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {perfumes.slice(0, 3).map((perfume, index) => (
            <motion.div
              key={perfume.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/perfumes/${perfume.id}`} className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer block">
                <motion.div whileHover={{ scale: 1.05 }} className="transition-transform duration-300">
                  <Image
                    src={perfume.src}
                    alt={perfume.name}
                    width={350}
                    height={350}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex flex-col items-center justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-xl font-bold mb-2">{perfume.name}</h3>
                    <p className="text-base text-gray-300 text-center mb-4">{perfume.tagline}</p>
                    <motion.button
                      className="bg-white text-gray-900 font-bold py-1 px-4 rounded-full hover:bg-gray-200 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      Check Details
                    </motion.button>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;