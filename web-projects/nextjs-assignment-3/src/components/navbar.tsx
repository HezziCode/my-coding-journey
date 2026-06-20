"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { FaLinkedinIn } from "react-icons/fa6"
import { SiInstagram } from "react-icons/si"
import { SlSocialTwitter } from "react-icons/sl"
import { FaBars, FaTimes } from "react-icons/fa"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  return (
    <main className="bg-black pt-10">
      <div className="bg-customBlack max-w-screen-lg mx-auto py-4 px-4 md:px-14 rounded-xl -mt-5 relative">
        <div className="flex justify-between items-center">
          <div className="md:hidden z-50" onClick={toggleMenu}>
            {isOpen ? <FaTimes size={25} className="text-gray-400" /> : <FaBars size={25} className="text-gray-400" />}
          </div>
          <nav
            className={`
            fixed md:relative top-0 left-0 h-full md:h-auto w-64 md:w-auto 
            bg-customBlack md:bg-transparent z-40 
            transform ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 
            transition-transform duration-1000 ease-in-out
            ${isOpen ? "opacity-100 visible" : "opacity-0 invisible md:opacity-100 md:visible"}
          `}
          >
            <ul className="flex flex-col md:flex-row gap-y-4 md:gap-x-28 text-gray-400 p-4 md:p-0 mt-16 md:mt-0">
              <li className="relative group">
                <Link href="/" className="hover:text-gray-300">
                  Home
                </Link>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all duration-300 ease-in-out"></span>
              </li>
              <li className="relative group">
                <Link href="/about" className="hover:text-gray-300">
                  About
                </Link>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all duration-300 ease-in-out"></span>
              </li>
              <li className="relative group">
                <Link href="/project" className="hover:text-gray-300">
                  Project
                </Link>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all duration-300 ease-in-out"></span>
              </li>
              <li className="relative group">
                <Link href="/contact" className="hover:text-gray-300">
                  Contact
                </Link>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-300 group-hover:w-full transition-all duration-300 ease-in-out"></span>
              </li>
            </ul>
          </nav>
          <div className="flex justify-center items-center">
            <Link
              href="https://www.linkedin.com/in/muhammad-huzaifa-9102282b7/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn size={25} className="text-gray-400 hover:text-gray-500 mx-2" />
            </Link>
            <Link href="https://www.instagram.com/itx_hezzi/" target="_blank" rel="noopener noreferrer">
              <SiInstagram size={25} className="text-gray-400 hover:text-gray-500 mx-2" />
            </Link>
            <Link href="https://github.com/mk26408527" target="_blank" rel="noopener noreferrer">
              <SlSocialTwitter size={25} className="text-gray-400 hover:text-gray-500 mx-2" />
            </Link>
          </div>
        </div>
        {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden" onClick={toggleMenu}></div>}
      </div>
    </main>
  )
}

export default Navbar

