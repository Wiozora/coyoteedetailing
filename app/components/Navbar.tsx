"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-[#0B0B0F]/90 backdrop-blur-md border-b border-[#1F2933]" : "bg-transparent py-4"}`}>
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="#home" className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] rounded-full opacity-50 blur-[2px] group-hover:blur-[8px] transition-all" />
                <img src="/logo.jpg" alt="Coyotee Detailing" className="relative h-14 w-14 rounded-full object-cover border border-white/20" />
              </div>

            </Link>
          </div>

          {/* Desktop Links (Center) */}
          <div className="hidden lg:flex items-center space-x-10">
            {["Home", "About", "Services", "Pricing", "Gallery", "Contact"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#A1A1AA] hover:text-white transition-colors font-bold text-[13px] uppercase tracking-[0.15em]"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Right Side Buttons */}
          <div className="hidden lg:flex items-center">
            <a href="#contact" className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] hover:scale-105 active:scale-95 text-white text-sm font-bold shadow-glow-purple transition-all">
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none p-2 rounded-lg bg-[#111827] border border-[#1F2933]"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[-1] bg-[#0B0B0F]/95 backdrop-blur-xl lg:hidden transition-all duration-500 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-10 px-6">
          {["Home", "About", "Services", "Pricing", "Gallery", "Contact"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-3xl text-white font-bold uppercase tracking-widest hover:text-[#22D3EE] transition-colors"
            >
              {item}
            </Link>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full max-w-xs text-center px-5 py-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white font-bold text-lg shadow-glow-purple"
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </nav>
  );
}
