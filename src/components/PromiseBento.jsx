import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, UserCheck, Award } from "lucide-react";
import { PROMISES } from "../data/siteContent";

const PROMISE_ICONS = {
  trust: ShieldCheck,
  privacy: Lock,
  care: UserCheck,
  excellence: Award,
};

export default function PromiseBento() {
  return (
    <section id="promise" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600">
              Our Four Pillars
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-royal-900 mt-2">
              Our Promise to Every Family
            </h2>
          </div>
          <p className="text-sm sm:text-base text-royal-900/70 max-w-md">
            Confidentiality and trust are the cornerstones of our services —
            upheld in every introduction we make.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROMISES.map((item, idx) => {
            const Icon = PROMISE_ICONS[item.id] || ShieldCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative p-7 rounded-3xl bg-gradient-to-b from-ivory-100 to-ivory-50 border border-gold-400/30 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-royal-800 text-gold-300 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full bg-gold-400/15 text-royal-800 border border-gold-400/30">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-royal-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-royal-900/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gold-400/20 flex items-center justify-between text-xs text-gold-600 font-medium">
                  <span>Universal Standard</span>
                  <span>0{idx + 1}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
