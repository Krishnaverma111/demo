// import React from "react";
// import { motion } from "framer-motion";
// import { Compass, HeartHandshake, Eye, Quote, ArrowUpRight, ShieldCheck } from "lucide-react";
// import { STORY_CONTENT, SUCCESS_STORIES, MATCHMAKING_STEPS } from "../data/siteContent";

// export default function StorySection() {
//   return (
//     <section id="story" className="relative py-24 bg-white border-y border-gold-400/20 overflow-hidden">
//       <div className="pointer-events-none absolute -right-40 top-16 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid lg:grid-cols-12 gap-12 items-start">
//           {/* Left Sticky Header */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="lg:col-span-5 lg:sticky lg:top-28 space-y-5"
//           >
//             <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-gold-600">
//               <Compass className="w-4 h-4" />
//               <span>{STORY_CONTENT.eyebrow}</span>
//             </div>

//             <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-royal-900 leading-tight">
//               {STORY_CONTENT.headline}
//             </h2>

//             <div className="w-20 h-[2px] bg-gradient-to-r from-gold-500 to-transparent" />

//             {/* Vision Highlight Card */}
//             <div className="mt-8 p-6 sm:p-7 rounded-2xl bg-ivory-50 border border-gold-400/35 shadow-sm">
//               <div className="flex items-center gap-2.5 text-royal-800 mb-3">
//                 <Eye className="w-5 h-5 text-gold-600" />
//                 <h3 className="font-serif text-2xl font-semibold">
//                   {STORY_CONTENT.vision.title}
//                 </h3>
//               </div>
//               <p className="text-sm sm:text-base text-royal-900/80 leading-relaxed italic font-serif text-lg">
//                 “{STORY_CONTENT.vision.statement}”
//               </p>
//             </div>

//             <div className="rounded-2xl border border-gold-400/25 bg-white p-6 shadow-sm">
//               <div className="mb-5 flex items-center justify-between gap-4">
//                 <div>
//                   <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">Our process</p>
//                   <h3 className="mt-1 font-serif text-2xl font-semibold text-royal-900">A considered journey</h3>
//                 </div>
//                 <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-gold-400/40 text-gold-600 sm:flex">✦</div>
//               </div>
//               <div className="space-y-4">
//                 {MATCHMAKING_STEPS.map((step) => (
//                   <div key={step.number} className="flex gap-3 border-t border-ivory-200 pt-4 first:border-t-0 first:pt-0">
//                     <span className="font-serif text-xl font-semibold text-gold-500">{step.number}</span>
//                     <div>
//                       <h4 className="text-sm font-semibold text-royal-900">{step.title}</h4>
//                       <p className="mt-1 text-xs leading-relaxed text-royal-900/65">{step.detail}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//             <div className="rounded-2xl border border-gold-400/25 bg-white p-6 shadow-sm">
//               <div className="mb-5 flex items-center justify-between gap-4">
//                 <div>
//                   <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">Our process</p>
//                   <h3 className="mt-1 font-serif text-2xl font-semibold text-royal-900">A considered journey</h3>
//                 </div>
//                 <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-gold-400/40 text-gold-600 sm:flex">✦</div>
//               </div>
//               <div className="space-y-4">
//                 {MATCHMAKING_STEPS.map((step) => (
//                   <div key={step.number} className="flex gap-3 border-t border-ivory-200 pt-4 first:border-t-0 first:pt-0">
//                     <span className="font-serif text-xl font-semibold text-gold-500">{step.number}</span>
//                     <div>
//                       <h4 className="text-sm font-semibold text-royal-900">{step.title}</h4>
//                       <p className="mt-1 text-xs leading-relaxed text-royal-900/65">{step.detail}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>

//           {/* Right Narrative Column */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.1 }}
//             className="lg:col-span-7 space-y-6"
//           >
//             <div id="success-story" className="group relative min-h-[400px] overflow-hidden rounded-[2rem] border border-red-100 bg-white shadow-[0_20px_70px_rgba(220,38,38,0.22)] scroll-mt-28">
//               <img
//                 src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=88"
//                 alt="A newly married couple sharing a quiet moment together"
//                 className="absolute inset-0 h-full w-full object-cover object-center brightness-105 saturate-110 opacity-35 transition duration-700 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/65 to-white/20" />
//               <div className="relative flex min-h-[400px] flex-col justify-between p-6 sm:p-8">
//                 <div className="flex items-center justify-between">
//                   <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-royal-700">
//                     <ShieldCheck className="h-3.5 w-3.5" /> A story shaped by trust
//                   </span>
//                   <span className="rounded-full border border-red-200 bg-white/90 px-3 py-1.5 text-xs text-royal-700">
//                     Delhi · London
//                   </span>
//                 </div>
//                 <div className="max-w-xl">
//                   <Quote className="mb-3 h-8 w-8 text-royal-600" />
//                   <p className="font-serif text-3xl leading-tight text-royal-900 sm:text-4xl">
//                     “The process felt personal, private, and genuinely aligned with our family values.”
//                   </p>
//                   <p className="mt-4 text-sm text-royal-900/65">— A Universal Matrimonials family</p>
//                 </div>
//               </div>
//             </div>
//             {/* 
//             <div className="grid gap-5 md:grid-cols-3">
//               {SUCCESS_STORIES.map((story, index) => (
//                 <motion.article
//                   key={story.names}
//                   initial={{ opacity: 0, y: 18 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.45, delay: index * 0.08 }}
//                   className="group overflow-hidden rounded-3xl border border-gold-400/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(220,38,38,0.18)]"
//                 >
//                   <div className="relative h-40 overflow-hidden bg-ivory-200">
//                     <img src={story.image} alt={`${story.names} success story`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
//                     <div className="absolute inset-0 bg-gradient-to-t from-royal-900/70 to-transparent" />
//                     <div className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold-200">{story.location}</div>
//                   </div>
//                   <div className="p-5">
//                     <div className="flex items-center justify-between gap-3">
//                       <h3 className="font-serif text-2xl font-semibold text-royal-900">{story.names}</h3>
//                       <span className="text-xs font-medium text-gold-600">A private story</span>
//                     </div>
//                     <h4 className="mt-3 text-sm font-semibold text-royal-900">{story.title}</h4>
//                     <p className="mt-2 text-sm leading-relaxed text-royal-900/70">{story.story}</p>
//                   </div>
//                 </motion.article>
//               ))}
//             </div> */}

//             <div className="p-8 sm:p-10 rounded-3xl bg-ivory-50 border border-gold-400/25 shadow-[0_12px_40px_rgb(22,11,16,0.04)] space-y-6">
//               {STORY_CONTENT.paragraphs.map((para, index) => (
//                 <p
//                   key={index}
//                   className={`leading-relaxed ${index === 0
//                       ? "font-serif text-2xl sm:text-3xl text-royal-900 font-medium"
//                       : "text-base sm:text-lg text-royal-900/75"
//                     }`}
//                 >
//                   {para}
//                 </p>
//               ))}

//               <div className="pt-6 border-t border-ivory-200 grid sm:grid-cols-2 gap-5">
//                 <div className="flex items-start gap-3">
//                   <div className="p-2.5 rounded-xl bg-royal-800 text-gold-300 shrink-0">
//                     <HeartHandshake className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <h4 className="font-serif text-xl font-semibold text-royal-900">
//                       Distinguished Lineage
//                     </h4>
//                     <p className="text-sm text-royal-900/70 mt-1">
//                       Exclusively serving industrialists, business-class groups,
//                       and refined families.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <div className="p-2.5 rounded-xl bg-royal-800 text-gold-300 shrink-0">
//                     <Compass className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <h4 className="font-serif text-xl font-semibold text-royal-900">
//                       India & Global Reach
//                     </h4>
//                     <p className="text-sm text-royal-900/70 mt-1">
//                       Trusted across metropolitan India and Global Indian
//                       households worldwide.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="grid sm:grid-cols-[1fr_auto] items-center gap-5 rounded-3xl border border-red-100 bg-white p-6 text-royal-900 shadow-[0_18px_45px_rgba(220,38,38,0.16)]">
//               <div>
//                 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">A considered beginning</p>
//                 <h3 className="mt-2 font-serif text-2xl font-semibold">Every introduction starts with listening.</h3>
//                 <p className="mt-2 max-w-xl text-sm leading-relaxed text-royal-900/70">Tell us what matters to your family. We will take it from there, with discretion at every step.</p>
//               </div>
//               <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-royal-600 bg-royal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-royal-700">
//                 Start privately <ArrowUpRight className="h-4 w-4" />
//               </a>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { motion } from "framer-motion";
import Electrotherm_india from "../asset/logo/clientage/Electrotherm india.jpg";
import goodluck from "../asset/logo/clientage/goodluck.png";
import PratapsonsHeritage from "../asset/logo/clientage/Pratapsons Heritage.jpg";
import silverand from "../asset/logo/clientage/silverand art place logo.jpg";
import {
  Compass,
  HeartHandshake,
  Eye,
  Quote,
  ArrowUpRight,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { STORY_CONTENT, MATCHMAKING_STEPS } from "../data/siteContent";

const CLIENT_CIRCLE_LOGOS = [
  {
    id: "UM-01",
    logoSrc: Electrotherm_india,
    tag: "Electrotherm India",
    ringClass: "border-gold-400/50 bg-white",
  },
  {
    id: "UM-02",
    logoSrc: goodluck,
    tag: "Goodluck",
    ringClass: "border-gold-500/50 bg-ivory-100",
  },
  {
    id: "UM-03",
    logoSrc: PratapsonsHeritage,
    tag: "Pratapsons Heritage",
    ringClass: "border-red-200/70 bg-white",
  },
  {
    id: "UM-04",
    logoSrc: silverand,
    tag: "Silver & Art Place",
    ringClass: "border-gold-500/50 bg-ivory-50",
  },
];

const CLIENT_SEGMENTS = [
  {
    title: "Business Houses & Industrialists",
    description:
      "Multi-generational enterprises and corporate leaders seeking discreet, value-aligned alliances.",
  },
  {
    title: "Global Indians & NRI Families",
    description:
      "Distinguished households across India, the UK, US, UAE, and global hubs connected with care.",
  },
  {
    title: "Prominent Communities",
    description:
      "Punjabi, Aggarwal, Jain, Marwari, and Maheshwari families curated through vetted networks.",
  },
];

export default function StorySection() {
  return (
    <section
      id="story"
      className="relative py-24 bg-white border-y border-gold-400/20 overflow-x-clip  scroll-mt-24"
    >
      <div className="pointer-events-none absolute -right-40 top-16 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:sticky lg:top-24 space-y-5"
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-gold-600">
              <Compass className="w-4 h-4" />
              <span>{STORY_CONTENT.eyebrow}</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-royal-900 leading-tight">
              {STORY_CONTENT.headline}
            </h2>

            <div className="w-20 h-[2px] bg-gradient-to-r from-gold-500 to-transparent" />

            {/* Vision Highlight Card */}
            <div className="p-6 rounded-2xl bg-ivory-50 border border-gold-400/35 shadow-sm">
              <div className="flex items-center gap-2.5 text-royal-800 mb-2.5">
                <Eye className="w-5 h-5 text-gold-600" />
                <h3 className="font-serif text-2xl font-semibold">
                  {STORY_CONTENT.vision.title}
                </h3>
              </div>
              <p className="text-royal-900/80 leading-relaxed italic font-serif text-lg">
                “{STORY_CONTENT.vision.statement}”
              </p>
            </div>

            {/* Process Card */}
            <div className="rounded-2xl border border-gold-400/25 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                    Our process
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-royal-900">
                    A considered journey
                  </h3>
                </div>
                <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-gold-400/40 text-gold-600 sm:flex">
                  ✦
                </div>
              </div>
              <div className="space-y-3.5">
                {MATCHMAKING_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-3 border-t border-ivory-200 pt-3.5 first:border-t-0 first:pt-0"
                  >
                    <span className="font-serif text-xl font-semibold text-gold-500">
                      {step.number}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-royal-900">
                        {step.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-royal-900/65">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Left Column VIP Clientele & Social Non-Disclosure Highlight */}
            <div className="rounded-2xl border border-gold-400/35 bg-ivory-50 p-5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
                  <ShieldCheck className="w-4 h-4 text-royal-800" />
                  VIP Clientele Standard
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-royal-800 border border-gold-400/30">
                  Zero Social Publish
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-royal-900">
                <span className="font-semibold text-royal-900 underline decoration-gold-500/70 underline-offset-4">
                  We do work in VIP clientele, so we do not publish their stories on social media
                </span>{" "}
                or reveal family identities publicly.
              </p>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Editorial Trust Quote Card (No Public Success Story) */}
            <div
              id="success-story"
              className="group relative min-h-[400px] overflow-hidden rounded-[2rem] border border-red-100 bg-white shadow-[0_20px_70px_rgba(220,38,38,0.22)] scroll-mt-28"
            >
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=88"
                alt="Intimate wedding celebration aesthetic"
                className="absolute inset-0 h-full w-full object-cover object-center brightness-105 saturate-110 opacity-35 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/65 to-white/20" />
              <div className="relative flex min-h-[400px] flex-col justify-between p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-royal-700">
                    <ShieldCheck className="h-3.5 w-3.5" /> VIP Clientele • Zero Public Stories
                  </span>
                  <span className="rounded-full border border-red-200 bg-white/90 px-3 py-1.5 text-xs text-royal-700">
                    Delhi · London
                  </span>
                </div>
                <div className="max-w-xl">
                  <Quote className="mb-3 h-8 w-8 text-royal-600" />
                  <p className="font-serif text-3xl leading-tight text-royal-900 sm:text-4xl">
                    “The process felt personal, private, and genuinely aligned with our family values.”
                  </p>
                  <p className="mt-4 text-sm text-royal-900/65">
                    — Verified Client Feedback • We serve a VIP clientele and never publish their stories on social media
                  </p>
                </div>
              </div>
            </div>

            {/* Our Clients Section with Circle Emblem Logos & VIP Privacy Highlight */}
            <div
              id="client"
              className="rounded-3xl border border-gold-400/30 bg-ivory-50 p-6 sm:p-8 shadow-[0_12px_40px_rgb(22,11,16,0.04)] space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gold-400/20 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
                    Our Clients
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-royal-900">
                    Trusted by Distinguished Families
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-gold-400/40 bg-white px-3.5 py-1.5 text-[11px] font-medium text-royal-800">
                  <Lock className="w-3.5 h-3.5 text-gold-600" />
                  VIP Discretion Guaranteed
                </span>
              </div>

              {/* Highlighted VIP Clientele & Social Non-Disclosure Notice */}
              <div className="rounded-2xl border-l-4 border-royal-800 bg-white px-5 py-4 shadow-2xs ring-1 ring-gold-400/30">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-royal-800 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                      VIP Clientele Confidentiality Notice
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-royal-900">
                      <span className="font-semibold text-royal-900 underline decoration-gold-500/70 underline-offset-4">
                        We work with a VIP clientele, so we do not publish their stories on social media
                      </span>{" "}
                      or share client photos and identities publicly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Circle Logo Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-2">
                {CLIENT_CIRCLE_LOGOS.map((item) => (
                  <div
                    key={item.id}
                    className="group flex flex-col items-center text-center gap-2.5"
                  >
                    <div
                      className={`h-20 w-20 rounded-full overflow-hidden border shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:shadow-md ${item.ringClass}`}
                    >
                      <img  
                        src={item.logoSrc}
                        alt={item.tag}
                        className="h-full w-full object-contain p-1.5 "
                      />
                    </div>
                    <span className="text-xs font-medium text-royal-900/80">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>

              {/* Client Segments */}
              <div className="grid sm:grid-cols-3 gap-4 pt-1">
                {CLIENT_SEGMENTS.map((seg) => (
                  <div
                    key={seg.title}
                    className="rounded-2xl border border-gold-400/25 bg-white p-4 shadow-2xs"
                  >
                    <h4 className="font-serif text-lg font-semibold text-royal-900">
                      {seg.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-royal-900/70">
                      {seg.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Story Narrative Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-ivory-50 border border-gold-400/25 shadow-[0_12px_40px_rgb(22,11,16,0.04)] space-y-6">
              {STORY_CONTENT.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className={`leading-relaxed ${
                    index === 0
                      ? "font-serif text-2xl sm:text-3xl text-royal-900 font-medium"
                      : "text-base sm:text-lg text-royal-900/75"
                  }`}
                >
                  {para}
                </p>
              ))}

              <div className="pt-6 border-t border-ivory-200 grid sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-royal-800 text-gold-300 shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-royal-900">
                      Distinguished Lineage
                    </h4>
                    <p className="text-sm text-royal-900/70 mt-1">
                      Exclusively serving industrialists, business-class groups,
                      and refined families.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-royal-800 text-gold-300 shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-royal-900">
                      India & Global Reach
                    </h4>
                    <p className="text-sm text-royal-900/70 mt-1">
                      Trusted across metropolitan India and Global Indian
                      households worldwide.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Banner */}
            <div className="grid sm:grid-cols-[1fr_auto] items-center gap-5 rounded-3xl border border-red-100 bg-white p-6 text-royal-900 shadow-[0_18px_45px_rgba(220,38,38,0.16)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  A considered beginning
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold">
                  Every introduction starts with listening.
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-royal-900/70">
                  Tell us what matters to your family. We will take it from there, with discretion at every step.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-royal-600 bg-royal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-royal-700"
              >
                Start privately <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}