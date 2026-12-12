import React from "react";
import { motion } from "framer-motion";
import { Crown, EyeOff, ShieldAlert, Sparkles, ArrowUpRight } from "lucide-react";

export default function EliteDivision({ onOpenInquiry }) {
  return (
    <section
      id="elite"
      className="py-24 bg-white text-royal-900 relative overflow-hidden"
    >
      {/* Luxury Gold Ambient Halos */}
      <div className="pointer-events-none absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-gold-400/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-royal-600/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-red-100 bg-white p-8 sm:p-12 lg:p-16 shadow-[0_24px_70px_rgba(220,38,38,0.2)]">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-royal-800 border border-royal-600 text-white text-xs uppercase tracking-[0.22em] font-semibold">
                <Crown className="w-3.5 h-3.5 text-white" />
                <span>By-Invitation Private Circle</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-royal-900 leading-tight">
                Universal Matrimonials{" "}
                <span className="text-royal-600 italic">ELITE</span>
              </h2>

              <div className="rounded-2xl border border-red-100 bg-white p-4 sm:p-5 shadow-sm">
                <p className="text-base sm:text-lg text-royal-900/75 leading-relaxed">
                  For distinguished families, business leaders, and Global Indians,
                  we offer <strong className="text-royal-700 font-medium">Universal Matrimonials ELITE</strong> — a by-invitation, completely private and bespoke matchmaking service.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-red-100 border-l-4 border-l-royal-600 shadow-sm">
                <p className="font-serif text-xl sm:text-2xl italic text-royal-700">
                  “No public profiles. No mass matching. Only handpicked, fully
                  verified families, introduced with utmost confidentiality.”
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenInquiry("ELITE By-Invitation Membership")}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-royal-600 text-white font-semibold text-sm sm:text-base hover:bg-royal-700 transition-all shadow-lg shadow-royal-600/20"
                >
                  <span>Request ELITE Invitation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Right Confidentiality Charter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5 space-y-4"
            >
              <div className="p-6 rounded-2xl bg-white border border-red-100 space-y-3 shadow-sm">
                <div className="flex items-center gap-3 text-royal-600">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal-600 text-white"><EyeOff className="w-5 h-5" /></span>
                  <h3 className="font-serif text-2xl font-semibold text-royal-900">
                    Zero Public Footprint
                  </h3>
                </div>
                <p className="text-sm text-royal-900/70 leading-relaxed">
                  We deeply respect the privacy of high-profile and
                  well-established families. As a matter of strict policy, we
                  never publish success stories or disclose client identities.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-red-100 space-y-3 shadow-sm">
                <div className="flex items-center gap-3 text-royal-600">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal-600 text-white"><ShieldAlert className="w-5 h-5" /></span>
                  <h3 className="font-serif text-2xl font-semibold text-royal-900">
                    Consent-First Introductions
                  </h3>
                </div>
                <p className="text-sm text-royal-900/70 leading-relaxed">
                  Every bio-profile and photograph is shared strictly after your
                  explicit approval, orchestrated directly by your Senior
                  Relationship Director.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-red-100 space-y-3 shadow-sm">
                <div className="flex items-center gap-3 text-royal-600">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal-600 text-white"><Sparkles className="w-5 h-5" /></span>
                  <h3 className="font-serif text-2xl font-semibold text-royal-900">
                    Handpicked Compatibility
                  </h3>
                </div>
                <p className="text-sm text-royal-900/70 leading-relaxed">
                  Thoughtful alignment across family heritage, education,
                  lifestyle, and global outlook.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
