
// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useRef,
// } from "react";

// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import MatchSearch from "./components/MatchSearch";
// import StorySection from "./components/StorySection";
// import WhatWeDo from "./components/WhatWeDo";
// import EliteDivision from "./components/EliteDivision";
// import PromiseBento from "./components/PromiseBento";
// import CommunitiesSection from "./components/CommunitiesSection";
// import WhyChooseUs from "./components/WhyChooseUs";
// import ContactSection from "./components/ContactSection";
// import Footer from "./components/Footer";

// const SECTION_PATHS = new Set([
//   "home",
//   "match-search",
//   "story",
//   "client",
//   "communities",
//   "elite",
//   "contact",
// ]);

// // Sections that are allowed to scroll (excludes "story" as requested)
// const SCROLLABLE_SECTIONS = new Set([
//   "home",
//   "match-search",
//   "story",
//   "client",
//   "communities",
//   "elite",
//   "contact",
// ]);

// const NAVBAR_OFFSET = 88;
// const STORAGE_KEY = "section_scroll_positions_v1";

// function loadSavedPositions() {
//   try {
//     const raw = window.sessionStorage.getItem(STORAGE_KEY);
//     return raw ? JSON.parse(raw) : {};
//   } catch {
//     return {};
//   }
// }

// function savePositions(positions) {
//   try {
//     window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
//   } catch {
//     // Ignore storage quota / privacy mode errors
//   }
// }

// export default function App() {
//   const [selectedInterest, setSelectedInterest] = useState(
//     "ELITE Private Consultation"
//   );

//   const hasHandledInitialScroll = useRef(false);
//   const activeSectionRef = useRef("home");
//   const isProgrammaticScrollRef = useRef(false);
//   const scrollReleaseTimerRef = useRef(null);
//   const positionsRef = useRef(loadSavedPositions());

//   const getSectionStartTop = useCallback((sectionId) => {
//     if (!sectionId || sectionId === "home") return 0;
//     const element = document.getElementById(sectionId);
//     if (!element) return null;
//     return Math.max(
//       0,
//       element.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET
//     );
//   }, []);

//   const smoothScrollTo = useCallback((top) => {
//     isProgrammaticScrollRef.current = true;
//     window.clearTimeout(scrollReleaseTimerRef.current);

//     window.scrollTo({
//       top: Math.max(0, top),
//       behavior: "smooth",
//     });

//     scrollReleaseTimerRef.current = window.setTimeout(() => {
//       isProgrammaticScrollRef.current = false;
//     }, 900);
//   }, []);

//   const recordCurrentScrollPosition = useCallback(() => {
//     if (isProgrammaticScrollRef.current) return;

//     const currentY = window.scrollY;
//     let currentSection = "home";

//     for (const sectionId of SCROLLABLE_SECTIONS) {
//       if (sectionId === "home") continue;
//       const el = document.getElementById(sectionId);
//       if (!el) continue;
//       const top = el.offsetTop - NAVBAR_OFFSET - 40;
//       if (currentY >= top) {
//         currentSection = sectionId;
//       }
//     }

//     activeSectionRef.current = currentSection;
//     positionsRef.current = {
//       ...positionsRef.current,
//       [currentSection]: currentY,
//     };
//     savePositions(positionsRef.current);
//   }, []);

//   // Track user scroll positions per section
//   useEffect(() => {
//     let rafId = null;

//     const onScroll = () => {
//       if (rafId !== null) return;
//       rafId = window.requestAnimationFrame(() => {
//         rafId = null;
//         recordCurrentScrollPosition();
//       });
//     };

//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => {
//       window.removeEventListener("scroll", onScroll);
//       if (rafId !== null) window.cancelAnimationFrame(rafId);
//       window.clearTimeout(scrollReleaseTimerRef.current);
//     };
//   }, [recordCurrentScrollPosition]);

//   // Navigate to a section with requested rules:
//   // - "story": do NOT scroll
//   // - Clicking same section / "home": scroll smoothly to its starting position
//   // - Opening another section: restore its last saved scroll position if available, else start
//   const scrollToSection = useCallback(
//     (sectionId, { updateUrl = false, forceStart = false } = {}) => {
//       const targetId = sectionId || "home";

//       if (updateUrl && SECTION_PATHS.has(targetId)) {
//         const nextUrl =
//           targetId === "home"
//             ? window.location.pathname
//             : `${window.location.pathname}#${targetId}`;
//         window.history.pushState(null, "", nextUrl);
//       }

//       // Do not scroll when clicking/opening "story"
//       if (targetId === "story" || !SCROLLABLE_SECTIONS.has(targetId)) {
//         return;
//       }

//       // Save where we are leaving from
//       if (!isProgrammaticScrollRef.current) {
//         positionsRef.current = {
//           ...positionsRef.current,
//           [activeSectionRef.current]: window.scrollY,
//         };
//         savePositions(positionsRef.current);
//       }

//       const startTop = getSectionStartTop(targetId);
//       if (startTop === null) return;

//       const isSameSection = activeSectionRef.current === targetId;
//       const savedTop = positionsRef.current[targetId];

//       const destinationTop =
//         forceStart || isSameSection || targetId === "home" || typeof savedTop !== "number"
//           ? startTop
//           : savedTop;

//       activeSectionRef.current = targetId;
//       smoothScrollTo(destinationTop);
//     },
//     [getSectionStartTop, smoothScrollTo]
//   );

//   // Open inquiry
//   const handleOpenInquiry = useCallback(
//     (interestLabel) => {
//       if (interestLabel) {
//         setSelectedInterest(interestLabel);
//       }

//       scrollToSection("contact", {
//         updateUrl: true,
//         forceStart: true,
//       });
//     },
//     [scrollToSection]
//   );

//   // Navigate between sections
//   const handleNavigateSection = useCallback(
//     (sectionId) => {
//       scrollToSection(sectionId, {
//         updateUrl: true,
//       });
//     },
//     [scrollToSection]
//   );

//   // Handle direct URL and initial page load (smooth scroll, no jump)
//   useEffect(() => {
//     if ("scrollRestoration" in window.history) {
//       window.history.scrollRestoration = "manual";
//     }

//     if (hasHandledInitialScroll.current) return;
//     hasHandledInitialScroll.current = true;

//     const handleInitialNavigation = () => {
//       const hashId = window.location.hash.replace(/^#/, "");
//       const pathId = window.location.pathname.replace(/^\/+|\/+$/g, "");
//       const targetId =
//         hashId || (SECTION_PATHS.has(pathId) ? pathId : "home");

//       if (targetId === "story") {
//         return;
//       }

//       if (targetId === "home") {
//         smoothScrollTo(0);
//         return;
//       }

//       if (SECTION_PATHS.has(targetId)) {
//         scrollToSection(targetId, { forceStart: true });
//       }
//     };

//     requestAnimationFrame(() => {
//       requestAnimationFrame(handleInitialNavigation);
//     });
//   }, [scrollToSection, smoothScrollTo]);

//   // Handle browser Back and Forward buttons
//   useEffect(() => {
//     const handlePopState = () => {
//       const hashId = window.location.hash.replace(/^#/, "");
//       const pathId = window.location.pathname.replace(/^\/+|\/+$/g, "");
//       const targetId =
//         hashId || (SECTION_PATHS.has(pathId) ? pathId : "home");

//       scrollToSection(targetId);
//     };

//     window.addEventListener("popstate", handlePopState);
//     return () => {
//       window.removeEventListener("popstate", handlePopState);
//     };
//   }, [scrollToSection]);

//   return (
//     <div className="min-h-screen bg-white text-royal-900">
//       <Navbar
//         onOpenInquiry={handleOpenInquiry}
//         onNavigateSection={handleNavigateSection}
//       />

//       <main>
//         <Hero onOpenInquiry={handleOpenInquiry} />

//         <MatchSearch onSearch={handleOpenInquiry} />

//         <StorySection />

//         <WhatWeDo />

//         <EliteDivision onOpenInquiry={handleOpenInquiry} />

//         <PromiseBento />

//         <CommunitiesSection onOpenInquiry={handleOpenInquiry} />

//         <WhyChooseUs />

//         <ContactSection
//           key={selectedInterest}
//           defaultInterest={selectedInterest}
//         />
//       </main>

//       <Footer />
//     </div>
//   );
// }







// test mode 


import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchSearch from "./components/MatchSearch";
import StorySection from "./components/StorySection";
import WhatWeDo from "./components/WhatWeDo";
import EliteDivision from "./components/EliteDivision";
import PromiseBento from "./components/PromiseBento";
import CommunitiesSection from "./components/CommunitiesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState("");

  const handleOpenInquiry = (topic = "Private Consultation") => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-royal-900">
      <Navbar onOpenInquiry={handleOpenInquiry} />

      <main className="flex-1 pt-20">
        <section id="hero" className="scroll-mt-24">
          <Hero onOpenInquiry={handleOpenInquiry} />
        </section>

        <section id="match-search" className="scroll-mt-24">
          <MatchSearch onOpenInquiry={handleOpenInquiry} />
        </section>

        <section id="story" className="scroll-mt-24">
          <StorySection />
        </section>

        <section id="approach" className="scroll-mt-24">
          <WhatWeDo />
        </section>

        <section id="elite" className="scroll-mt-24">
          <EliteDivision onOpenInquiry={handleOpenInquiry} />
        </section>

        <section id="promise" className="scroll-mt-24">
          <PromiseBento />
        </section>

        <section id="communities" className="scroll-mt-24">
          <CommunitiesSection />
        </section>

        <section id="why-us" className="scroll-mt-24">
          <WhyChooseUs />
        </section>

        <section id="contact" className="scroll-mt-24">
          <ContactSection />
        </section>
      </main>

      <Footer />

      {/* {inquiryOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-red-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-semibold text-royal-900">
                {inquiryTopic}
              </h2>
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                className="text-sm text-royal-900/60 hover:text-royal-900"
              >
                Close
              </button>
            </div>
            <p className="text-sm text-royal-900/70">
              Add your consultation inquiry form here.
            </p>
          </div>
        </div>
      )} */}
    </div>
  );
}
