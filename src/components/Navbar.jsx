import React, { useState, useEffect } from "react";
import { Menu, X, ShieldCheck, ArrowUpRight } from "lucide-react";
import { BRAND_INFO } from "../data/siteContent";
import logo from "../asset/logo/website logo.jpeg"

const NAV_LINKS = [
  { label: "Find a Match", href: "#match-search" },
  { label: "Our Story", href: "#story" },
  { label: "Success Stories", href: "#success-story" },
  { label: "Communities", href: "#communities" },
  { label: "ELITE Division", href: "#elite" },
];

export default function Navbar({ onOpenInquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-white border-b border-red-100 shadow-[0_8px_30px_rgba(127,29,29,0.08)] py-3"
        : "bg-white/95 backdrop-blur-xl border-b border-red-100 shadow-sm py-4"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Mark */}
        <a href="#" className="flex items-center gap-3 group">


          {/* <div className="w-10 h-10 rounded-full bg-royal-800 border border-red-200 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <span className="font-serif text-white text-xl font-semibold tracking-wider">
              UM
            </span>
          </div> */}
          <img
            src={logo}
            alt="Universal Matrimonials Logo"
            className="h-10 w-10 rounded-full object-cover border border-red-200 shadow-md group-hover:scale-105 transition-transform duration-200"
          />


          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-royal-900 leading-none">
              {BRAND_INFO.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-royal-600 font-semibold mt-1">
              Where Legacies Meet
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-royal-900/80 hover:text-royal-700 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-royal-600 hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => onOpenInquiry("ELITE Private Consultation")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-royal-800 text-white text-sm font-semibold border border-royal-600 hover:bg-royal-700 transition-all shadow-sm"
          >
            <ShieldCheck className="w-4 h-4 text-gold-300" />
            <span>Private Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-gold-300" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 rounded-xl border border-gold-400/30 text-royal-900 bg-ivory-100/80"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-red-100 px-6 pt-4 pb-7 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-royal-900 py-1.5 border-b border-ivory-200/70"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry("ELITE Private Consultation");
            }}
            className="w-full py-3 rounded-full bg-royal-800 text-ivory-50 font-medium text-sm flex items-center justify-center gap-2 border border-gold-400/40"
          >
            <ShieldCheck className="w-4 h-4 text-gold-300" />
            <span>Request Private Consultation</span>
          </button>
        </div>
      )}
    </header>
  );
}
