"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
type NavbarProps = {
  locale: string;
  services: string;
  howItWorks: string;
  whyUs: string;
  contact: string;
  quote: string;
};

export default function Navbar({
  locale,
  services,
  howItWorks,
  whyUs,
  contact,
  quote,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-3xl font-bold text-[#1E3A5F]">
          Fix<span className="text-[#4CAF50]">Hus</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="hover:text-[#4CAF50]">
            {services}
          </a>

          <a href="#how-it-works" className="hover:text-[#4CAF50]">
            {howItWorks}
          </a>

          <a href="#why" className="hover:text-[#4CAF50]">
            {whyUs}
          </a>

          <a href="#contact" className="hover:text-[#4CAF50]">
            {contact}
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-3">
            {locale !== "da" && (
              <Link
                href="/da"
                className="px-3 py-2 rounded-lg hover:bg-gray-100"
              >
                🇩🇰
              </Link>
            )}

            {locale !== "en" && (
              <Link
                href="/en"
                className="px-3 py-2 rounded-lg hover:bg-gray-100"
              >
                🇬🇧
              </Link>
            )}

            {locale !== "de" && (
              <Link
                href="/de"
                className="px-3 py-2 rounded-lg hover:bg-gray-100"
              >
                🇩🇪
              </Link>
            )}
          </div>

          <a
            href="#quote"
            className="hidden md:block bg-[#4CAF50] text-white px-6 py-3 rounded-xl font-semibold"
          >
            {quote}
          </a>

          {/* Mobile Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="flex flex-col p-6 gap-4">
            <a href="#services" onClick={() => setIsOpen(false)}>
              {services}
            </a>

            <a href="#how-it-works" onClick={() => setIsOpen(false)}>
              {howItWorks}
            </a>

            <a href="#why" onClick={() => setIsOpen(false)}>
              {whyUs}
            </a>

            <a href="#contact" onClick={() => setIsOpen(false)}>
              {contact}
            </a>

            <a
              href="#quote"
              onClick={() => setIsOpen(false)}
              className="bg-[#4CAF50] text-white text-center py-3 rounded-xl font-semibold"
            >
              {quote}
            </a>

            <hr />

            <div className="flex gap-4">
              <div className="flex gap-4">
                {locale !== "da" && <Link href="/da">🇩🇰 Dansk</Link>}

                {locale !== "en" && <Link href="/en">🇬🇧 English</Link>}

                {locale !== "de" && <Link href="/de">🇩🇪 Deutsch</Link>}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
