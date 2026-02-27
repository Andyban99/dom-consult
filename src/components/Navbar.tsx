"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<"DE" | "EN">("DE");
  const [activeItem, setActiveItem] = useState("Über uns");
  const [isScrolled, setIsScrolled] = useState(false);

  // Switch to light navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLight = isScrolled;

  const menuItems = [
    { name: "Homepage", href: "/" },
    { name: "Über uns", href: "/ueber-uns" },
    { name: "Produkte", href: "/produkte", hasDropdown: true },
    { name: "Blog", href: "/blog" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  const languages = [
    { code: "DE" as const, flagSrc: "/icons/flag-de-round.svg" },
    { code: "EN" as const, flagSrc: "/icons/flag-en-round.svg" },
  ];

  const currentLang = languages.find((l) => l.code === currentLanguage);

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 w-full px-10 py-4 font-[family-name:var(--font-be-vietnam-pro)] transition-all duration-300
        ${isLight ? "bg-white shadow-md" : "bg-[#5C6AC4]"}
      `}
    >
      <div className="flex items-center justify-between">
        {/* Logo - Original PNG */}
        <Link href="/" className="flex items-center">
          <Image
            src={isLight ? "/icons/logo.png" : "/icons/logo-white.png"}
            alt="DomConsult"
            width={180}
            height={40}
            className="h-auto w-auto"
            priority
          />
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          {menuItems.map((item) => (
            <div key={item.name} className="relative">
              {item.hasDropdown ? (
                <button
                  onClick={() => setIsProductsOpen(!isProductsOpen)}
                  className={`flex items-center gap-1.5 text-[15px] font-medium transition-colors
                    ${
                      activeItem === item.name
                        ? isLight
                          ? "text-[#6B7AD4]"
                          : "text-white"
                        : isLight
                          ? "text-[#444647] hover:text-[#6B7AD4]"
                          : "text-white/90 hover:text-white"
                    }
                  `}
                >
                  <span
                    className={
                      activeItem === item.name
                        ? "underline decoration-2 underline-offset-[6px]"
                        : ""
                    }
                  >
                    {item.name}
                  </span>
                  <svg
                    className={`h-4 w-4 transition-transform ${isProductsOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setActiveItem(item.name)}
                  className={`text-[15px] font-medium transition-colors
                    ${
                      activeItem === item.name
                        ? isLight
                          ? "text-[#6B7AD4]"
                          : "text-white"
                        : isLight
                          ? "text-[#444647] hover:text-[#6B7AD4]"
                          : "text-white/90 hover:text-white"
                    }
                  `}
                >
                  <span
                    className={
                      activeItem === item.name
                        ? "underline decoration-2 underline-offset-[6px]"
                        : ""
                    }
                  >
                    {item.name}
                  </span>
                </Link>
              )}

              {/* Products Dropdown */}
              {item.hasDropdown && isProductsOpen && (
                <div className="absolute left-0 top-full z-50 mt-3 w-48 rounded-xl bg-white py-2 shadow-xl">
                  <Link
                    href="/produkte/granos"
                    className="block px-4 py-2.5 text-sm text-[#444647] hover:bg-[#F6F7F9]"
                  >
                    Granos
                  </Link>
                  <Link
                    href="/produkte/andere"
                    className="block px-4 py-2.5 text-sm text-[#444647] hover:bg-[#F6F7F9]"
                  >
                    Andere Produkte
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Side: CTA + Language */}
        <div className="flex items-center gap-6">
          {/* CTA Button */}
          <Link
            href="/bestellen"
            className={`rounded-full px-6 py-2.5 text-sm font-medium transition-colors
              ${
                isLight
                  ? "bg-[#6B7AD4] text-white hover:bg-[#4D5A99]"
                  : "border-2 border-white bg-white text-[#6B7AD4] hover:bg-[#F6F7F9]"
              }
            `}
          >
            Bestell Granos!
          </Link>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className={`flex items-center gap-2 text-sm font-medium transition-colors
                ${isLight ? "text-[#444647]" : "text-white"}
              `}
            >
              <Image
                src={currentLang?.flagSrc || "/icons/flag-de-round.svg"}
                alt={currentLanguage}
                width={24}
                height={24}
                className="rounded-full"
              />
              <span>{currentLanguage}</span>
              <svg
                className={`h-4 w-4 transition-transform ${isLanguageOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke={isLight ? "#6B7AD4" : "currentColor"}
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Language Dropdown */}
            {isLanguageOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-28 overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setCurrentLanguage(lang.code);
                      setIsLanguageOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-full px-3 py-2 text-sm font-medium transition-colors
                      ${
                        currentLanguage === lang.code
                          ? "bg-[#4D5A99] text-white"
                          : "text-[#444647] hover:bg-[#F6F7F9]"
                      }
                    `}
                  >
                    <Image
                      src={lang.flagSrc}
                      alt={lang.code}
                      width={20}
                      height={20}
                      className="rounded-full"
                    />
                    <span>{lang.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
