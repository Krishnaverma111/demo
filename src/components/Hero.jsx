// import React from "react";
// import { motion } from "framer-motion";
// import { Crown, Lock, Sparkles, ArrowRight, Globe2, ShieldCheck } from "lucide-react";
// import { BRAND_INFO } from "../data/siteContent";

// export default function Hero({ onOpenInquiry }) {
//   return (
//     <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-white">
//       <div className="pointer-events-none absolute inset-x-0 top-0 h-[670px] overflow-hidden">
//         <img
//           src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2200&q=88"
//           alt="Elegant wedding ceremony with floral decor"
//           className="hero-image-drift absolute inset-0 h-full w-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/15" />
//         <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white" />
//       </div>
//       {/* Ambient Radial Luxury Glows */}
//       <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-radial-gold blur-3xl opacity-80" />
//       <div className="pointer-events-none absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-royal-800/[0.04] blur-3xl" />

//       {/* Subtle Architectural Grid Hairlines */}
//       <div
//         className="pointer-events-none absolute inset-0 opacity-[0.28]"
//         style={{
//           backgroundImage:
//             "linear-gradient(to right, rgba(220,38,38,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,38,38,0.08) 1px, transparent 1px)",
//           backgroundSize: "72px 72px",
//         }}
//       />

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
//         <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
//           {/* Left Column: Editorial Headline & Tagline */}
//           <motion.div
//             initial={{ opacity: 0, y: 26 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="lg:col-span-7 space-y-7"
//           >
//             <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-red-200 shadow-sm">
//               <Crown className="w-3.5 h-3.5 text-gold-600" />
//               <span className="text-xs uppercase tracking-[0.2em] font-semibold text-royal-800">
//                 {BRAND_INFO.subtitle}
//               </span>
//             </div>

//             <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-royal-900 tracking-tight leading-[1.06]">
//               Where Legacies{" "}
//               <span className="italic font-normal text-gold-300">Meet.</span>
//             </h1>

//             <p className="font-serif text-2xl sm:text-3xl text-gold-600 italic leading-snug">
//               Discretion is Our Promise. Excellence is Our Standard.
//             </p>

//             <p className="text-base sm:text-lg text-royal-900/75 max-w-2xl leading-relaxed">
//               Marriage is not just the union of two people — it is the union of
//               two families, two values, and two futures. We curate verified,
//               confidential alliances for distinguished families across India and
//               Global Indians.
//             </p>

//             <div className="flex flex-wrap items-center gap-4 pt-2">
//               <button
//                 onClick={() => onOpenInquiry("Share Bio-Profile Privately")}
//                 className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-royal-800 text-ivory-50 font-medium text-sm sm:text-base shadow-lg shadow-royal-900/15 hover:bg-royal-700 transition-all border border-gold-400/40"
//               >
//                 <span>Begin a Confidential Conversation</span>
//                 <ArrowRight className="w-4 h-4 text-gold-300 group-hover:translate-x-1 transition-transform" />
//               </button>

//               <a
//                 href="#elite"
//                 className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-ivory-50/95 hover:bg-ivory-50 text-royal-900 font-medium text-sm sm:text-base border border-gold-400/35 transition-all"
//               >
//                 <Sparkles className="w-4 h-4 text-gold-600" />
//                 <span>Explore ELITE Division</span>
//               </a>
//             </div>

//             {/* Trust Micro-Bar */}
//             <div className="pt-6 border-t border-gold-300/35 grid grid-cols-3 gap-4 max-w-xl">
//               <div>
//                 <p className="font-serif text-2xl sm:text-3xl font-semibold text-royal-700">
//                   100%
//                 </p>
//                   <p className="text-xs text-royal-900/65 mt-0.5">
//                   Verified & Screened Families
//                 </p>
//               </div>
//               <div>
//                 <p className="font-serif text-2xl sm:text-3xl font-semibold text-royal-700">
//                   Zero
//                 </p>
//                   <p className="text-xs text-royal-900/65 mt-0.5">
//                   Public Profiles or Disclosures
//                 </p>
//               </div>
//               <div>
//                 <p className="font-serif text-2xl sm:text-3xl font-semibold text-royal-700">
//                   Global
//                 </p>
//                   <p className="text-xs text-royal-900/65 mt-0.5">
//                   India & NRI Alliances
//                 </p>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right Column: Luxury Bento Dossier Preview Card */}
//           <motion.div
//             initial={{ opacity: 0, y: 32 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
//             className="lg:col-span-5"
//           >
//             <div className="relative min-h-[560px] rounded-[2rem] bg-white text-royal-900 p-6 sm:p-8 shadow-[0_24px_70px_rgba(220,38,38,0.2)] border border-red-100 overflow-hidden">
//               <img
//                 src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85"
//                 alt="Bride and groom celebrating an intimate wedding ceremony"
//                 className="absolute inset-0 w-full h-full object-cover opacity-25"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-white via-white/75 to-white/35" />
//               {/* Decorative corner ring */}
//               <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full border border-gold-400/25" />
//               <div className="pointer-events-none absolute -bottom-24 -left-20 w-64 h-64 rounded-full bg-red-100/70 blur-2xl" />

//               <div className="relative h-full min-h-[500px] flex flex-col justify-between space-y-6">
//                 <div className="flex items-center justify-between border-b border-red-100 pb-4">
//                   <span className="text-xs uppercase tracking-[0.22em] text-royal-700 font-semibold">
//                     Private Family Mandate
//                   </span>
//                   <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-red-50 text-royal-700 border border-red-200">
//                     <Lock className="w-3 h-3" /> By Invitation
//                   </span>
//                 </div>

//                 <blockquote className="rounded-2xl border border-red-100 bg-white/90 p-5 font-serif text-2xl sm:text-3xl italic text-royal-900 leading-snug shadow-[0_16px_40px_rgba(220,38,38,0.14)]">
//                   “In a world of endless profiles and random matches, we chose a
//                   different path — a path of trust, privacy, and personal care.”
//                 </blockquote>

//                 <div className="space-y-3 pt-2">
//                   <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/95 border border-red-100">
//                     <Crown className="w-5 h-5 text-royal-600 shrink-0 mt-0.5" />
//                     <div>
//                       <p className="text-sm font-semibold text-royal-900">
//                         Senior Relationship Director
//                       </p>
//                       <p className="text-xs text-royal-900/65 mt-0.5">
//                         Dedicated one-on-one stewardship for every family’s
//                         values and aspirations.
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/95 border border-red-100">
//                     <Globe2 className="w-5 h-5 text-royal-600 shrink-0 mt-0.5" />
//                     <div>
//                       <p className="text-sm font-semibold text-royal-900">
//                         Industrialists, Business Houses & NRIs
//                       </p>
//                       <p className="text-xs text-royal-900/65 mt-0.5">
//                         Curated alliances across India and global destinations
//                         since 2020 with modern remote precision.
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="pt-2 flex items-center justify-between gap-4 text-xs text-royal-700/90">
//                   <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> Strict No-Disclosure Policy</span>
//                   <span>Consent-Only Introductions</span>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { motion } from "framer-motion";
import { Crown, Lock, Sparkles, ArrowRight, Globe2, ShieldCheck } from "lucide-react";
import { BRAND_INFO } from "../data/siteContent";

export default function Hero({ onOpenInquiry }) {
  const handleBeginConversation = () => {
    onOpenInquiry?.("Share Bio-Profile Privately");
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      const top = contactEl.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      window.location.hash = "#contact";
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[670px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2200&q=88"
          alt="Elegant wedding ceremony with floral decor"
          className="hero-image-drift absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white" />
      </div>

      {/* Ambient Radial Luxury Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-radial-gold blur-3xl opacity-80" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-royal-800/[0.04] blur-3xl" />

      {/* Subtle Architectural Grid Hairlines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(220,38,38,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,38,38,0.08) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-red-200 shadow-sm">
              <Crown className="w-3.5 h-3.5 text-gold-600" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-royal-800">
                {BRAND_INFO.subtitle}
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-royal-900 tracking-tight leading-[1.06]">
              Where Legacies{" "}
              <span className="italic font-normal text-gold-300">Meet.</span>
            </h1>

            <p className="font-serif text-2xl sm:text-3xl text-gold-600 italic leading-snug">
              Discretion is Our Promise. Excellence is Our Standard.
            </p>

            <p className="text-base sm:text-lg text-royal-900/75 max-w-2xl leading-relaxed">
              Marriage is not just the union of two people — it is the union of
              two families, two values, and two futures. We curate verified,
              confidential alliances for distinguished families across India and
              Global Indians.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleBeginConversation}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-royal-800 text-ivory-50 font-medium text-sm sm:text-base shadow-lg shadow-royal-900/15 hover:bg-royal-700 transition-all border border-gold-400/40"
              >
                <span>Begin a Confidential Conversation</span>
                <ArrowRight className="w-4 h-4 text-gold-300 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#elite"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-ivory-50/95 hover:bg-ivory-50 text-royal-900 font-medium text-sm sm:text-base border border-gold-400/35 transition-all"
              >
                <Sparkles className="w-4 h-4 text-gold-600" />
                <span>Explore ELITE Division</span>
              </a>
            </div>

            {/* Trust Micro-Bar */}
            <div className="pt-6 border-t border-gold-300/35 grid grid-cols-3 gap-4 max-w-xl">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-royal-700">
                  100%
                </p>
                <p className="text-xs text-royal-900/65 mt-0.5">
                  Verified & Screened Families
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-royal-700">
                  Zero
                </p>
                <p className="text-xs text-royal-900/65 mt-0.5">
                  Public Profiles or Disclosures
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-royal-700">
                  Global
                </p>
                <p className="text-xs text-royal-900/65 mt-0.5">
                  India & NRI Alliances
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Luxury Bento Dossier Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative min-h-[560px] rounded-[2rem] bg-white text-royal-900 p-6 sm:p-8 shadow-[0_24px_70px_rgba(220,38,38,0.2)] border border-red-100 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85"
                alt="Bride and groom celebrating an intimate wedding ceremony"
                className="absolute inset-0 w-full h-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/75 to-white/35" />

              {/* Decorative corner ring */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full border border-gold-400/25" />
              <div className="pointer-events-none absolute -bottom-24 -left-20 w-64 h-64 rounded-full bg-red-100/70 blur-2xl" />

              <div className="relative h-full min-h-[500px] flex flex-col justify-between space-y-6">
                <div className="flex items-center justify-between border-b border-red-100 pb-4">
                  <span className="text-xs uppercase tracking-[0.22em] text-royal-700 font-semibold">
                    Private Family Mandate
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-red-50 text-royal-700 border border-red-200">
                    <Lock className="w-3 h-3" /> By Invitation
                  </span>
                </div>

                <blockquote className="rounded-2xl border border-red-100 bg-white/90 p-5 font-serif text-2xl sm:text-3xl italic text-royal-900 leading-snug shadow-[0_16px_40px_rgba(220,38,38,0.14)]">
                  “In a world of endless profiles and random matches, we chose a
                  different path — a path of trust, privacy, and personal care.”
                </blockquote>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/95 border border-red-100">
                    <Crown className="w-5 h-5 text-royal-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-royal-900">
                        Senior Relationship Director
                      </p>
                      <p className="text-xs text-royal-900/65 mt-0.5">
                        Dedicated one-on-one stewardship for every family’s
                        values and aspirations.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/95 border border-red-100">
                    <Globe2 className="w-5 h-5 text-royal-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-royal-900">
                        Industrialists, Business Houses & NRIs
                      </p>
                      <p className="text-xs text-royal-900/65 mt-0.5">
                        Curated alliances across India and global destinations
                        since 2020 with modern remote precision.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-4 text-xs text-royal-700/90">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Strict No-Disclosure Policy
                  </span>
                  <span>Consent-Only Introductions</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
