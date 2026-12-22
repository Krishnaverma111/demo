import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users2, CheckCircle2, ArrowRight } from "lucide-react";
import { COMMUNITIES } from "../data/siteContent";

export default function CommunitiesSection({ onOpenInquiry }) {
  const [selected, setSelected] = useState(COMMUNITIES[0].name);

  return (
    <section
      id="communities"
      className="py-10 bg-white border-y border-gold-400/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-gold-600">
            <Users2 className="w-4 h-4" />
            <span>Our Community Network</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-royal-900">
            Carefully Curated Databank of Prominent Communities
          </h2>
          <p className="text-base text-royal-900/75">
            This extensive, verified network enables us to present suitable
            alliances aligned with your family’s preferences, background, and
            values.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {COMMUNITIES.map((comm) => {
            const isActive = selected === comm.name;
            return (
              <motion.button
                type="button"
                data-card="network"
                key={comm.name}
                onClick={() => setSelected(comm.name)}
                whileHover={{ y: -4 }}
                  className={`text-left p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-[0_16px_40px_rgba(220,38,38,0.18)] ${
                  isActive
                    ? "bg-white text-royal-900 border-royal-600 shadow-[0_16px_40px_rgba(220,38,38,0.2)]"
                    : "bg-white text-royal-900 border-gold-400/25 hover:border-royal-600/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-xs uppercase tracking-widest font-semibold ${
                        "text-royal-600"
                      }`}
                    >
                      Network
                    </span>
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        "text-royal-600"
                      }`}
                    />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-2">
                    {comm.name}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      "text-royal-900/70"
                    }`}
                  >
                    {comm.description}
                  </p>
                </div>

                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenInquiry(`${comm.name} Community Alliance`);
                  }}
                  className={`mt-6 pt-3 border-t text-xs font-medium inline-flex items-center gap-1.5 ${
                    isActive
                      ? "border-red-200 text-royal-700"
                      : "border-ivory-200 text-royal-800"
                  }`}
                >
                  <span>Enquire for {comm.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
