import React from "react";
import { BRAND_INFO } from "../data/siteContent";

export default function Footer() {
  return (
    <footer className="bg-white text-royal-900/70 border-t border-red-100 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-gold-400/15">
          <div>
            <h3 className="font-serif text-3xl font-semibold text-royal-900">
              {BRAND_INFO.name}
            </h3>
            <p className="font-serif italic text-lg text-royal-600 mt-1">
              {BRAND_INFO.taglinePrimary} {BRAND_INFO.taglineSecondary}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#story" className="hover:text-royal-600 transition-colors">
              Our Story
            </a>
            <a href="#approach" className="hover:text-royal-600 transition-colors">
              What We Do
            </a>
            <a href="#elite" className="hover:text-royal-600 transition-colors">
              ELITE Division
            </a>
            <a href="#promise" className="hover:text-royal-600 transition-colors">
              Our Promise
            </a>
            <a href="#communities" className="hover:text-royal-600 transition-colors">
              Communities
            </a>
            <a href="#contact" className="hover:text-royal-600 transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-royal-900/50">
          <p>
            © 2021- {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>
            Strict Confidentiality Policy • No Public Profiles • Verified Alliances
          </p>
        </div>
      </div>
    </footer>
  );
}
