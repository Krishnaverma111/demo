
import React from "react";
import { motion } from "framer-motion";
import { WHY_CHOOSE_US } from "../data/siteContent";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600">
            The Universal Distinction
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-royal-900 mt-2">
            Why Distinguished Families Choose Universal Matrimonials
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="p-7 rounded-3xl bg-ivory-100/60 border border-gold-400/25 hover:border-gold-400/60 transition-all"
            >
              <span className="font-serif text-3xl font-semibold text-gold-500">
                {item.number}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-royal-900 mt-3 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-royal-900/75 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
