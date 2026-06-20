"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { perfumes } from "@/lib/data";

const CollectionsPage = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-radial from-gray-900 to-black text-white">
      <div className="container mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-10 md:mb-16">All Collections</h1>
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {perfumes.map((perfume, index) => (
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
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{perfume.name}</h3>
                    <p className="text-base md:text-lg text-gray-300 text-center mb-4">{perfume.tagline}</p>
                    <motion.button
                      className="bg-white text-gray-900 font-bold py-2 px-6 rounded-full hover:bg-gray-200 transition-colors"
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

export default CollectionsPage;
