'use client'

import { useState, ReactNode } from "react";
import Link from "next/link";
import { FaRegHeart, FaSearch, FaShoppingCart } from "react-icons/fa";
import { BsPersonCircle } from "react-icons/bs";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu"; // Adjust imports based on your UI library

interface NavLinkProps {
  href: string;
  children: ReactNode;
  active?: boolean;
}

interface NavIconProps {
  href: string;
  icon: ReactNode;
}

interface SearchBarProps {
  mobile?: boolean;
}

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Exclusive</h1>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden sm:flex sm:space-x-8">
            <NavLink href="/" active>
              Home
            </NavLink>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/contact">Contact</NavLink>
            <NavLink href="/signup">Sign Up</NavLink>
          </div>

          {/* Icons Section */}
          <div className="hidden sm:flex items-center space-x-6">
            <SearchBar />
            <NavIcon href="/wishlist" icon={<FaRegHeart className="h-6 w-6 text-black" />} />

            {/* Cart Icon */}
            <div className="relative cursor-pointer">
            <Link href="/cart">
              <FaShoppingCart size={24} color="black" />
             <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
             3
             </span>
          </Link>
        </div>

            {/* Account Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center cursor-pointer">
                <BsPersonCircle size={24} color="black" />
                <span className="ml-2">Account</span>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="bg-white text-black shadow-lg rounded-md">
                <DropdownMenuItem>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/logout">Logout</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={toggleSearch}
              className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
            >
              <FaSearch className="h-6 w-6" />
            </button>
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
            >
              {isMobileMenuOpen ? (
                <AiOutlineClose className="block h-6 w-6" />
              ) : (
                <AiOutlineMenu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {isSearchOpen && (
        <div className="sm:hidden">
          <SearchBar mobile />
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <MobileNavLink href="/" active>
              Home
            </MobileNavLink>
            <MobileNavLink href="/about">About</MobileNavLink>
            <MobileNavLink href="/contact">Contact</MobileNavLink>
            <MobileNavLink href="/signup">Sign Up</MobileNavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLink: React.FC<NavLinkProps> = ({ href, children, active = false }) => (
  <Link
    href={href}
    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
      active
        ? "border-gray-500 text-gray-900"
        : "border-transparent text-gray-400 hover:border-gray-300 hover:text-gray-700"
    }`}
  >
    {children}
  </Link>
);

const MobileNavLink: React.FC<NavLinkProps> = ({ href, children, active = false }) => (
  <Link
    href={href}
    className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
      active
        ? "bg-gray-50 border-gray-400 text-gray-500"
        : "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700"
    }`}
  >
    {children}
  </Link>
);

const NavIcon: React.FC<NavIconProps> = ({ href, icon }) => (
  <Link href={href} className="p-2 text-gray-400 hover:text-gray-500">
    {icon}
  </Link>
);

const SearchBar: React.FC<SearchBarProps> = ({ mobile = false }) => (
  <div className={`${mobile ? "px-2 py-4" : "relative"}`}>
    <div className="relative">
      <input
        type="text"
        placeholder="What are you looking for?"
        className="w-full bg-gray-100 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-gray-400"
      />
      <button className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700">
        <FaSearch className="h-5 w-5" />
      </button>
    </div>
  </div>
);

export default Navbar;
