"use client";

import { motion } from "framer-motion";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import Link from "next/link";

const TwitterIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-.424.727-.666 1.581-.666 2.477 0 1.61.82 3.027 2.053 3.858-.764-.024-1.482-.234-2.11-.583v.062c0 2.256 1.605 4.14 3.737 4.568-.39.106-.803.162-1.227.162-.3 0-.593-.028-.877-.082.593 1.85 2.307 3.198 4.342 3.234-1.595 1.25-3.604 1.995-5.786 1.995-.376 0-.747-.022-1.112-.065 2.062 1.323 4.51 2.092 7.14 2.092 8.57 0 13.255-7.098 13.255-13.254 0-.202-.005-.403-.014-.602.91-.658 1.7-1.476 2.323-2.41z" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.98v16h4.98v-8.396c0-2.002 1.809-3.634 4.02-3.634 2.209 0 4 1.632 4 3.634v8.396h5v-10c0-5.522-4.478-10-10-10s-10 4.478-10 10v10h5v-10c0-2.761 2.239-5 5-5s5 2.239 5 5v5z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z" />
  </svg>
);

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="text-white py-12 px-4 border-t border-gray-800 bg-[#000000]"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 text-center md:text-left">
          {/* Column 1: Subscribe */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-lg font-bold mb-4" style={{ color: "#A56C41" }}>
              Huzen Perfumes
            </h4>
            <h5 className="font-semibold mb-2">Subscribe to Our Newsletter:</h5>
            <div className="text-gray-400 text-xs mb-4">
              Receive Updates on New Arrivals and Special Promotions!
            </div>
            <div className="flex mb-4">
              <input
                type="email"
                placeholder="Your email here"
                className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-700 rounded-l-md focus:outline-none focus:ring-2 focus:ring-gray-500 text-xs"
              />
              <motion.button
                className="font-bold px-4 py-2 rounded-r-md transition-colors text-xs"
                style={{ backgroundColor: "#A56C41", color: "white" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Submit
              </motion.button>
            </div>
            <div className="flex gap-4 justify-center md:justify-start">
              <motion.a href="https://x.com/huzaifasys" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <TwitterIcon />
              </motion.a>
              <motion.a href="https://www.facebook.com/huzaifasys" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <FacebookIcon />
              </motion.a>
              <motion.a href="https://www.linkedin.com/in/huzaifasys/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <LinkedInIcon />
              </motion.a>
              <motion.a href="https://www.instagram.com/huzaifasys/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <InstagramIcon />
              </motion.a>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h5 className="font-semibold mb-4">Categories</h5>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Fashion
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Jewelry
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Sports
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Electronics
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Indoor
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Shopping */}
          <div>
            <h5 className="font-semibold mb-4">Shopping</h5>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Payments
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Delivery options
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Buyer protection
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Customer care */}
          <div>
            <h5 className="font-semibold mb-4">Customer care</h5>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Help center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Returns & refund
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Survey & feedback
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-center text-gray-500 border-t border-gray-800 mt-10 pt-6">
          <div className="text-xs">
            © {new Date().getFullYear()} Huzen Perfumes Inc. All rights
            reserved
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
