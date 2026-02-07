"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import constants from "../constants";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navItems = constants.navItemsConfig;

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 bg-opacity-70 backdrop-blur-sm z-50 shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-white">
          {constants.globalConfig.brandName}
        </Link>
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className={`text-lg font-medium transition-colors hover:text-blue-400 ${pathname === item.href ? "text-blue-500" : "text-white"}`}>
              {item.name}
            </Link>
          ))}
        </div>
        {/* Mobile Navigation Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(true)} className="text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col items-center justify-center h-screen w-screen overflow-y-auto p-4 pt-16 animate-fade-in">
          <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex flex-col items-center space-y-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-2xl font-medium transition-colors hover:text-blue-400 ${pathname === item.href ? "text-blue-500" : "text-white"}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
