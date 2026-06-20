'use client'

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import store from "../../public/store.png"
import { SlSocialFacebook } from "react-icons/sl"
import { SiInstagram } from "react-icons/si"
import { PiTwitterLogo } from "react-icons/pi"
import { FiLinkedin } from "react-icons/fi"
import { IoSendOutline } from "react-icons/io5"
import Link from "next/link"

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Subscribe Section */}
        <div className="space-y-4">
          <h1 className="font-bold text-2xl">Exclusive</h1>
          <h2 className="font-semibold text-lg">Subscribe</h2>
          <p className="text-sm text-gray-300">Get 10% off your first order</p>
          <div className="flex items-center mt-3 rounded-md overflow-hidden border border-gray-700">
            <Input
              className="flex-1 text-gray-300 bg-transparent px-3 py-2 focus:outline-none border-none"
              placeholder="Enter your email"
            />
            <Button variant="ghost" size="icon" className="text-white hover:bg-gray-800">
              <IoSendOutline size={20} />
            </Button>
          </div>
        </div>

        {/* Support Section */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg">Support</h2>
          <p className="text-sm text-gray-300">111 Bijoy Sarani, Dhaka,<br />DH 1515, Bangladesh.</p>
          <p className="text-sm text-gray-300">exclusive@gmail.com</p>
          <p className="text-sm text-gray-300">+88015-88888-9999</p>
        </div>

        {/* Account Section */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg">Account</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">My Account</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Login / Register</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cart</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Wishlist</a></li>
          </ul>
        </div>

        {/* Quick Link Section */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg">Quick Link</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Download App Section */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg">Download App</h2>
          <p className="text-sm text-gray-300">Save $3 with App New User Only</p>
          <div className="flex space-x-4">
          <Link href={'https://play.google.com/'} target="_blank"><Image src={store} alt="QR Code && PlayStore" width={140} height={140} className="rounded-md" />
          </Link>
          </div>
          <div className="flex space-x-4 mt-4">
            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-gray-800">
             <Link href={'https://www.facebook.com/'} target="_blank"><SlSocialFacebook size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-gray-800">
            <Link href={'https://www.instagram.com/itx_hezzi/'} target="_blank"><SiInstagram size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-gray-800">
            <Link href={'https://x.com/Huzaifa20008'} target="_blank"><PiTwitterLogo size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-gray-800">
             <Link href={'https://www.linkedin.com/in/muhammad-huzaifa-9102282b7/'} target="_blank"><FiLinkedin size={20} /></Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Footer Text */}
      <div className="mt-12 pt-8 text-center border-t border-gray-800">
        <p className="text-sm text-gray-500">
          © Copyright Rimel 2022. All rights reserved
        </p>
      </div>
    </footer>
  )
}

export default Footer

