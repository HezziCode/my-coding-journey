"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const AboutPage = () => {
  return (
    <>
      <section
        className="relative py-24 md:py-48 px-4 text-white min-h-[60vh] flex items-center bg-cover bg-center" // Adjusted padding and height
        style={{ backgroundImage: 'url("/about-bg.png")' }}
      >
        <div className="absolute inset-0 opacity-60"></div> {/* Dark overlay */}
        <div className="container mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6" // Responsive font size
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" // Responsive font size
          >
            At Huzen Perfume, we believe that perfumes are more than just scents; they are expressions of one&apos;s individuality and style. Our passion for exquisite fragrances led us to curate a collection that captures the essence of diverse personalities, bringing you an unparalleled olfactory experience.
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-[#000000] text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#AB572D]">Our Story</h2>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed">
            Huzen Perfumes was founded by a group of perfume enthusiasts with a shared vision to create a haven for perfume lovers seeking authentic, locally-inspired fragrances. Inspired by the diversity and richness of cultures around the world, we set out on a journey to curate a collection of scents that capture the essence of each region. Our aim is to bring you closer to the heart and soul of different cultures through the art of perfumery.
          </p>
        </div>
        {/* Full-width image section */}
        <div className="w-full mt-12 md:mt-16">
          <Image
            src="/about-middle.png"
            alt="About Middle Image"
            width={1920}
            height={500}
            layout="responsive"
            objectFit="cover"
          />
        </div>
      </section>

      <section className="py-16 mb-10 md:mb-20 px-4 bg-[#000000] text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-[#AB572D]">What Makes Us Unique</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            {/* First Paragraph */}
            <div>
              <p className="text-base text-gray-300 leading-relaxed">
                <span className="font-bold">Locally inspired</span>
                Our perfumes are meticulously crafted to reflect the cultural heritage, traditions, and landscapes of various regions. From the vibrant streets of Marrakech to the serene cherry blossom gardens of Kyoto, each fragrance tells a unique story that resonates with its origin.
              </p>
            </div>
            {/* Second Paragraph */}
            <div>
              <span className="font-bold">High-Quality Ingredients</span>
              <p className="text-base text-gray-300 leading-relaxed">
                We believe that the key to an extraordinary scent lies in the quality of ingredients. That&apos;s why we collaborate with expert perfumers who source the finest and ethically-sourced materials from around the world. We never compromise on the quality of our products, ensuring a long-lasting and luxurious experience.
              </p>
            </div>
            {/* Third Paragraph */}
            <div>
              <span className="font-bold">Personalized Service</span>
              <p className="text-base text-gray-300 leading-relaxed">
                We understand that choosing the perfect scent is a deeply personal experience. Our team of fragrance experts is always ready to assist you in finding a fragrance that complements your personality and style. Whether you&apos;re exploring new scents or seeking to rediscover an old favorite, we&apos;re here to guide you every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;