"use client"
import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="bg-gradient-to-r from-green-800 to-green-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 cursor-pointer">
            <img src="/logo2.png" alt="FPOConnect Logo" className="h-20 w-20 p-1" />
            
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#fpos" className="hover:text-yellow-300 transition-colors duration-200 cursor-pointer">
              FPOs Directory
            </Link>
            <Link href="#products" className="hover:text-yellow-300 transition-colors duration-200 cursor-pointer">
              Products
            </Link>
            <Link href="#eco-tourism" className="hover:text-yellow-300 transition-colors duration-200 cursor-pointer">
              Eco-Tourism
            </Link>
            <Link
              href="https://meukart.com"
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-green-800 px-4 py-2 rounded-lg font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-200 shadow-md cursor-pointer"
            >
              FPO2FPO Trade (Login)
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-yellow-300 transition-colors duration-200 cursor-pointer p-2"
            >
              <svg
                className={`w-6 h-6 transform transition-transform duration-200 ${isMobileMenuOpen ? "rotate-90" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-green-600 bg-green-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="#fpos"
                className="block px-3 py-2 text-white hover:text-yellow-300 hover:bg-green-700 rounded-md transition-all duration-200 cursor-pointer"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                FPOs Directory
              </Link>
              <Link
                href="#products"
                className="block px-3 py-2 text-white hover:text-yellow-300 hover:bg-green-700 rounded-md transition-all duration-200 cursor-pointer"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                href="#eco-tourism"
                className="block px-3 py-2 text-white hover:text-yellow-300 hover:bg-green-700 rounded-md transition-all duration-200 cursor-pointer"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Eco-Tourism
              </Link>
              <Link
                href="https://meukart.com"
                className="block mx-3 my-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-green-800 px-4 py-2 rounded-lg font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-200 shadow-md text-center cursor-pointer"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                FPO2FPO Trade (Login)
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
