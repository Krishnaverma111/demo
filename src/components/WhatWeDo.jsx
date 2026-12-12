import React from "react";
import { motion } from "framer-motion";
import { UserCheck, Laptop, Users } from "lucide-react";
import { WHAT_WE_DO } from "../data/siteContent";

const ICONS = [UserCheck, Laptop, Users];

export default function WhatWeDo() {
  return (
    <section id="approach" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600">
            {WHAT_WE_DO.eyebrow}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-royal-900">
            {WHAT_WE_DO.headline}
          </h2>
          <p className="text-base sm:text-lg text-royal-900/75 leading-relaxed">
            {WHAT_WE_DO.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {WHAT_WE_DO.highlights.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group p-8 rounded-3xl bg-ivory-100/70 hover:bg-ivory-100 border border-gold-400/25 hover:border-gold-400/60 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-2xl bg-royal-800 text-gold-300 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-royal-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-royal-900/75 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
