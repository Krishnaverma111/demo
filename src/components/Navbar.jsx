import React, { useState, useEffect } from "react";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { Menu, X, ShieldCheck, ArrowUpRight } from "lucide-react";
import { BRAND_INFO } from "../data/siteContent";
import logo from "../asset/logo/website logo.jpeg";

const NAV_LINKS = [
  { label: "Find a Match", to: "match-search" },
  { label: "Our Story", to: "story" },
  { label: "Clientele", to: "approach" },
  { label: "Communities", to: "communities" },
  { label: "ELITE Division", to: "elite" },
  // { label: "Private Consultation", to: "contact" },
];

export default function Navbar({ onOpenInquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openConsultationAndScroll = () => {
    setMobileOpen(false);
    onOpenInquiry?.("ELITE Private Consultation");
    scroll.scrollTo(document.getElementById("contact")?.offsetTop - 88 || 0, {
      duration: 500,
      smooth: true,
    });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-white border-b border-red-100 shadow-[0_8px_30px_rgba(127,29,29,0.08)] py-3"
        : "bg-white/95 backdrop-blur-xl border-b border-red-100 shadow-sm py-4"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Mark */}
        <div
          type="button"
          onClick={() => scroll.scrollToTop({ duration: 500, smooth: true })}
          className="flex items-center gap-3 group text-left"
        >
          <img
            src={logo}
            alt="Universal Matrimonials Logo"
            className="h-10 w-10 rounded-full  object-cover border border-red-200 shadow-md group-hover:scale-105 transition-transform duration-200 "
          />

          <div className="flex flex-col bg-white">
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-royal-900 leading-none">
              {BRAND_INFO.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-royal-600 font-semibold mt-1">
              Where Legacies Meet
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              spy={true}
              smooth={true}
              offset={-88}
              duration={500}
              activeClass="text-royal-700 after:w-full"
              onClick={
                item.to === "contact"
                  ? () => onOpenInquiry?.("ELITE Private Consultation")
                  : undefined
              }
              className="cursor-pointer text-sm font-semibold text-royal-900/80 hover:text-royal-700 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-royal-600 hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </ScrollLink>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={openConsultationAndScroll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-royal-800 text-white text-sm font-semibold border border-royal-600 hover:bg-royal-700 transition-all shadow-sm"
          >
            <ShieldCheck className="w-4 h-4 text-gold-300" />
            <span>Private Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-gold-300" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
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
              <ScrollLink
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-88}
                duration={500}
                onClick={() => {
                  setMobileOpen(false);
                  if (item.to === "contact") {
                    onOpenInquiry?.("ELITE Private Consultation");
                  }
                }}
                className="cursor-pointer text-base font-medium text-royal-900 py-1.5 border-b border-ivory-200/70"
              >
                {item.label}
              </ScrollLink>
            ))}
          </div>
          <button
            type="button"
            onClick={openConsultationAndScroll}
            className="  w-full py-3 rounded-full bg-royal-800 text-ivory-50 font-medium text-sm flex items-center justify-center gap-2 border border-gold-400/40"
          >
            <ShieldCheck className="w-4 h-4 text-gold-300" />
            Private Consultation
          </button>
        </div>
      )}
    </header>
  );
}