"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="bg-blue-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div>
            <Link href="/" className="text-2xl font-bold font-montserrat">
              Imperials Bright Limited
            </Link>
          </div>
          <div className={isMobile ? "hidden" : "flex"}>
            <Link href="/" className="px-4 py-2 hover:text-orange-500">
              Home
            </Link>
            <Link href="/about" className="px-4 py-2 hover:text-orange-500">
              About
            </Link>
            <Link href="/services" className="px-4 py-2 hover:text-orange-500">
              Services
            </Link>
            <Link href="/products" className="px-4 py-2 hover:text-orange-500">
              Products
            </Link>
            <Link href="/contact" className="px-4 py-2 hover:text-orange-500">
              Contact
            </Link>
            <Link href="/contact" className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600">
              Get Quote
            </Link>
          </div>
          <div className={isMobile ? "block" : "hidden"}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden">
            <Link href="/" className="block px-4 py-2 hover:bg-blue-800 text-white">
              Home
            </Link>
            <Link href="/about" className="block px-4 py-2 hover:bg-blue-800 text-white">
              About
            </Link>
            <Link href="/services" className="block px-4 py-2 hover:bg-blue-800 text-white">
              Services
            </Link>
            <Link href="/products" className="block px-4 py-2 hover:bg-blue-800 text-white">
              Products
            </Link>
            <Link href="/contact" className="block px-4 py-2 hover:bg-blue-800 text-white">
              Contact
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-2 bg-orange-500 text-white hover:bg-orange-600 rounded"
            >
              Get Quote
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}