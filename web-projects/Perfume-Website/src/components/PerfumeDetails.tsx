"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Perfume } from "@/lib/data";
import toast from "react-hot-toast";

const PerfumeDetails = ({ perfume }: { perfume: Perfume }) => {
  const handleAddToCart = () => {
    toast.success(`${perfume.name} added to cart!`);
  };

  const handleAddToWishlist = () => {
    toast.success(`${perfume.name} added to wishlist!`);
  };

  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-radial from-gray-900 to-black text-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full h-[500px] rounded-lg overflow-hidden shadow-lg"
          >
            <Image
              src={perfume.src}
              alt={perfume.name}
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {perfume.name}
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-4">
              {perfume.tagline}
            </p>

            {/* Placeholder for Star rating and number of reviews */}
            <div className="flex items-center mb-4">
              <span className="text-yellow-400 text-lg md:text-xl">★★★★★</span>{" "}
              {/* 5 stars */}
              <span className="ml-2 text-gray-300 text-sm md:text-base">
                (128 Reviews)
              </span>
            </div>

            <p className="text-base md:text-lg mb-6">
              {perfume.fullDescription}
            </p>

            <p className="text-2xl md:text-3xl font-bold text-gray-300 mb-6">
              ${perfume.price.toFixed(2)} USD
            </p>

            <div className="flex items-center space-x-4 flex-wrap">
              <motion.button
                className="bg-white text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
              >
                Add to Cart
              </motion.button>
              {/* Heart icon for wishlist */}
              <motion.button
                className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Add to Wishlist"
                onClick={handleAddToWishlist}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-red-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </motion.button>
            </div>

            <div className="mb-6 mt-8">
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                Scent Notes
              </h3>
              <ul className="list-disc list-inside">
                <li>
                  <span className="font-bold">Top:</span> {perfume.notes.top}
                </li>
                <li>
                  <span className="font-bold">Middle:</span>{" "}
                  {perfume.notes.middle}
                </li>
                <li>
                  <span className="font-bold">Base:</span> {perfume.notes.base}
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Moved Product details section below the main grid */}
        <div className="mt-12">
          <h3 className="text-xl md:text-2xl font-bold mb-2">
            Product details
          </h3>
          <p>
            Step into a world of unparalleled opulence with Luxurious Elixir, an
            exquisite fragrance that weaves an enchanting symphony of gold and
            luxury. This gilded elixir is a celebration of sophistication,
            crafted with the finest essences and imbued with the allure of
            precious golden hues. From the first spritz to the lingering
            dry-down, Luxurious Elixir promises an intoxicating experience that
            embodies the essence of lavish indulgence.
          </p>
        </div>

        <div className="mt-12">
          <h3 className="text-xl md:text-2xl font-bold mb-2">
            The Golden Overture
          </h3>
          <p>
            Luxurious Elixir opens with a grand flourish of radiant citrus and
            sun-kissed fruits, reminiscent of golden rays caressing your senses.
            The opulent heart unfolds with a bouquet of velvety roses and rare
            blooms, their essence radiating with the allure of gilded petals. As
            the fragrance settles, a sumptuous blend of warm amber, creamy
            vanilla, and smooth sandalwood evokes a sense of ultimate luxury and
            refinement.
          </p>
        </div>

        <div className="mt-16 text-center">
          <Image
            src="/single-prod-four-images.png"
            alt="Discover more perfumes"
            width={1200}
            height={400}
            className="rounded-lg shadow-lg mx-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default PerfumeDetails;
