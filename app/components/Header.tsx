"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header className="bg-black bg-opacity-80 backdrop-blur-md border-b border-gray-800 p-2 sm:p-4 sticky top-0 z-20">
        <div className="container mx-auto flex items-center justify-between">
          <button
            className="sm:hidden text-red-600 text-2xl font-bold"
            onClick={toggleMenu}
          >
            ☰
          </button>
          <nav className="hidden sm:block mr-8">
            <ul className="flex space-x-12 text-lg font-bold uppercase tracking-widest text-red-600">
              <li>
                <Link href="/" className="hover:text-red-500 transition-colors nav-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-red-500 transition-colors nav-link">
                  Booking
                </Link>
              </li>
              <li>
                <Link href="/merch" className="hover:text-red-500 transition-colors nav-link">
                  Get Merch
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-red-500 transition-colors nav-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/archives" className="hover:text-red-500 transition-colors nav-link">
                  Archives
                </Link>
              </li>
            </ul>
          </nav>
          <Image
            src="/WHITE_SWAN_LOGO.jpg"
            alt="White Swan Live Logo"
            width={180}
            height={60}
            className="max-w-full h-auto"
            priority
          />
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-95 z-30 flex flex-col items-center justify-center sm:hidden">
            <button
              className="absolute top-4 right-4 text-red-600 text-3xl"
              onClick={toggleMenu}
            >
              ×
            </button>
            <nav className="flex flex-col space-y-6 text-xl font-bold uppercase tracking-widest text-red-600">
              <Link href="/" className="hover:text-red-500 transition-colors py-2 px-4 min-h-12 flex items-center nav-link" onClick={toggleMenu}>
                Home
              </Link>
              <Link href="/booking" className="hover:text-red-500 transition-colors py-2 px-4 min-h-12 flex items-center nav-link" onClick={toggleMenu}>
                Booking
              </Link>
              <Link href="/merch" className="hover:text-red-500 transition-colors py-2 px-4 min-h-12 flex items-center nav-link" onClick={toggleMenu}>
                Get Merch
              </Link>
              <Link href="/about" className="hover:text-red-500 transition-colors py-2 px-4 min-h-12 flex items-center nav-link" onClick={toggleMenu}>
                About Us
              </Link>
              <Link href="/archives" className="hover:text-red-500 transition-colors py-2 px-4 min-h-12 flex items-center nav-link" onClick={toggleMenu}>
                Archives
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
