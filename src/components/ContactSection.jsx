// import React, { useState } from "react";
// import { Mail, Phone, Globe, Send, MessageCircle, CheckCircle2 } from "lucide-react";
// import { BRAND_INFO, COMMUNITIES } from "../data/siteContent";

// export default function ContactSection({ defaultInterest = "ELITE Private Consultation" }) {
//   const [formData, setFormData] = useState({
//     familyName: "",
//     phone: "",
//     email: "",
//     community: "Punjabi",
//     serviceType: defaultInterest,
//     notes: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitted(true);
//   };

//   const handleWhatsApp = () => {
//     const text = encodeURIComponent(
//       `Namaste Universal Matrimonials, I would like to initiate a confidential matchmaking consultation.\nName: ${formData.familyName || "Prospective Family"
//       }\nCommunity: ${formData.community}\nInterest: ${formData.serviceType}`
//     );
//     window.open(`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${text}`, "_blank");
//   };

//   return (
//     <section
//       id="contact"
//       className="py-24 bg-white border-t border-gold-400/25"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid lg:grid-cols-12 gap-12 items-start">
//           {/* Direct Concierge Details */}
//           <div className="lg:col-span-5 space-y-6">
//             <span className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600">
//               Get in Touch
//             </span>
//             <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-royal-900 leading-tight">
//               Begin a Private & Dignified Alliance Search
//             </h2>
//             <p className="text-base text-royal-900/75 leading-relaxed">
//               We would be grateful for the opportunity to serve you and assist
//               in finding a suitable alliance for your ward. Kindly share your
//               details or send the bio-profile and photograph directly to our
//               Senior Relationship Desk.
//             </p>

//             <div className="space-y-4 pt-2">
//               <a
//                 href={`mailto:${BRAND_INFO.email}`}
//                 className="flex items-center gap-4 p-4 rounded-2xl bg-ivory-50 border border-gold-400/30 hover:border-gold-400 transition-colors"
//               >
//                 <div className="w-11 h-11 rounded-xl bg-royal-800 text-gold-300 flex items-center justify-center shrink-0">
//                   <Mail className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs uppercase tracking-wider text-royal-900/60 font-medium">
//                     Send Bio-Profile & Photograph
//                   </p>
//                   <p className="text-sm sm:text-base font-semibold text-royal-900">
//                     {BRAND_INFO.email}
//                   </p>
//                 </div>
//               </a>

//               <div className="flex items-center gap-4 p-4 rounded-2xl bg-ivory-50 border border-gold-400/30">
//                 <div className="w-11 h-11 rounded-xl bg-royal-800 text-gold-300 flex items-center justify-center shrink-0">
//                   <Phone className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs uppercase tracking-wider text-royal-900/60 font-medium">
//                     Senior Relationship Desk
//                   </p>
//                   <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5">
//                     {BRAND_INFO.phones.map((num) => (
//                       <a
//                         key={num}
//                         href={`tel:${num.replace(/\s+/g, "")}`}
//                         className="text-sm sm:text-base font-semibold text-royal-900 hover:text-gold-600"
//                       >
//                         {num}
//                       </a>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-4 p-4 rounded-2xl bg-ivory-50 border border-gold-400/30">
//                 <div className="w-11 h-11 rounded-xl bg-royal-800 text-gold-300 flex items-center justify-center shrink-0">
//                   <Globe className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs uppercase tracking-wider text-royal-900/60 font-medium">
//                     Official Portal
//                   </p>
//                   <p className="text-sm sm:text-base font-semibold text-royal-900">
//                     {BRAND_INFO.website}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Confidential Callback Form */}
//           <div className="lg:col-span-7">
//             <div className="p-8 sm:p-10 rounded-3xl bg-ivory-50 border border-gold-400/35 shadow-xl">
//               {submitted ? (
//                 <div className="py-12 text-center space-y-4">
//                   <div className="w-14 h-14 rounded-full bg-royal-800 text-gold-300 flex items-center justify-center mx-auto">
//                     <CheckCircle2 className="w-7 h-7" />
//                   </div>
//                   <h3 className="font-serif text-3xl font-semibold text-royal-900">
//                     Confidential Request Received
//                   </h3>
//                   <p className="text-sm sm:text-base text-royal-900/75 max-w-md mx-auto">
//                     Thank you, {formData.familyName || "esteemed family"}. A
//                     Senior Relationship Director will connect with you discreetly
//                     at your preferred time.
//                   </p>
//                   <button
//                     onClick={() => setSubmitted(false)}
//                     className="mt-4 px-6 py-2.5 rounded-full border border-gold-400/50 text-sm font-medium text-royal-900 hover:bg-ivory-100"
//                   >
//                     Submit Another Inquiry
//                   </button>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} className="space-y-5">
//                   <div>
//                     <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-royal-900">
//                       Request a Private Callback
//                     </h3>
//                     <p className="text-xs sm:text-sm text-royal-900/65 mt-1">
//                       100% confidential. Your information is never shared or
//                       displayed publicly.
//                     </p>
//                   </div>

//                   <div className="grid sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
//                         Your Name / Family Name *
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         placeholder="e.g., Mr. R. K. Aggarwal"
//                         value={formData.familyName}
//                         onChange={(e) =>
//                           setFormData({ ...formData, familyName: e.target.value })
//                         }
//                         className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
//                       />
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
//                         Contact Number *
//                       </label>
//                       <input
//                         type="tel"
//                         required
//                         placeholder="+91 98XXX XXXXX"
//                         value={formData.phone}
//                         onChange={(e) =>
//                           setFormData({ ...formData, phone: e.target.value })
//                         }
//                         className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
//                         Email Address
//                       </label>
//                       <input
//                         type="email"
//                         placeholder="family@domain.com"
//                         value={formData.email}
//                         onChange={(e) =>
//                           setFormData({ ...formData, email: e.target.value })
//                         }
//                         className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
//                       />
//                     </div>

//                     <div>
//                       <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
//                         Community Preference
//                       </label>
//                       <select
//                         value={formData.community}
//                         onChange={(e) =>
//                           setFormData({ ...formData, community: e.target.value })
//                         }
//                         className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
//                       >
//                         {COMMUNITIES.map((c) => (
//                           <option key={c.name} value={c.name}>
//                             {c.name}
//                           </option>
//                         ))}
//                         <option value="Other Distinguished Family">
//                           Other Distinguished Family
//                         </option>
//                       </select>
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
//                       Brief Note / Alliance Expectations
//                     </label>
//                     <textarea
//                       rows={3}
//                       placeholder="Share preferences regarding education, business background, or location (India / NRI)..."
//                       value={formData.notes}
//                       onChange={(e) =>
//                         setFormData({ ...formData, notes: e.target.value })
//                       }
//                       className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
//                     />
//                   </div>

//                   <div className="flex flex-wrap items-center gap-3 pt-2">
//                     {/* <button
//                       type="submit"
//                       className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-royal-800 text-ivory-50 font-medium text-sm hover:bg-royal-700 transition-colors border border-gold-400/40"
//                     >
//                       <Send className="w-4 h-4 text-gold-300" />
//                       <span>Submit Confidential Inquiry</span>
//                     </button> */}

//                     <button
//                       type="button"
//                       onClick={handleWhatsApp}
//                       className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-ivory-100 text-royal-900 font-medium text-sm border border-gold-400/40 hover:bg-ivory-200/70 transition-colors"
//                     >
//                       <MessageCircle className="w-4 h-4 text-royal-800" />
//                       <span>WhatsApp Desk</span>
//                     </button>
//                   </div>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useEffect, useState } from "react";
import { Mail, Phone, Globe, Send, MessageCircle, CheckCircle2 } from "lucide-react";
import { BRAND_INFO, COMMUNITIES } from "../data/siteContent";

export default function ContactSection({
  defaultInterest = "ELITE Private Consultation",
  matchSearch = null,
}) {
  const [formData, setFormData] = useState({
    familyName: "",
    phone: "",
    email: "",
    community: "Punjabi",
    serviceType: defaultInterest,
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, serviceType: defaultInterest }));
  }, [defaultInterest]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const params = new URLSearchParams(window.location.search);
    let stored = {};
    try {
      stored = JSON.parse(
        window.sessionStorage.getItem("universal_matrimonials_match_search") || "{}"
      );
    } catch {
      stored = {};
    }

    const lookingFor =
      matchSearch?.lookingFor || params.get("lookingFor") || stored.lookingFor || "";
    const ageRange =
      matchSearch?.ageRange || params.get("ageRange") || stored.ageRange || "";
    const location =
      matchSearch?.location || params.get("location") || stored.location || "";

    const lines = [
      "Namaste Universal Matrimonials, I would like to initiate a confidential matchmaking consultation.",
      `Name: ${formData.familyName || "Prospective Family"}`,
      formData.phone && `Phone: ${formData.phone}`,
      formData.email && `Email: ${formData.email}`,
      lookingFor && `Looking For: ${lookingFor}`,
      ageRange && `Age Range: ${ageRange}`,
      `Community: ${formData.community}`,
      location && `Preferred Location: ${location}`,
      `Interest: ${formData.serviceType}`,
      formData.notes && `Notes: ${formData.notes}`,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));
    const phone = String(BRAND_INFO.whatsappNumber || "").replace(/[^\d]/g, "");
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="py-24 bg-white border-t border-gold-400/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Direct Concierge Details */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600">
              Get in Touch
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-royal-900 leading-tight">
              Begin a Private & Dignified Alliance Search
            </h2>
            <p className="text-base text-royal-900/75 leading-relaxed">
              We would be grateful for the opportunity to serve you and assist
              in finding a suitable alliance for your ward. Kindly share your
              details or send the bio-profile and photograph directly to our
              Senior Relationship Desk.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-ivory-50 border border-gold-400/30 hover:border-gold-400 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-royal-800 text-gold-300 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-royal-900/60 font-medium">
                    Send Bio-Profile & Photograph
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-royal-900">
                    {BRAND_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-ivory-50 border border-gold-400/30">
                <div className="w-11 h-11 rounded-xl bg-royal-800 text-gold-300 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-royal-900/60 font-medium">
                    Senior Relationship Desk
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5">
                    {BRAND_INFO.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, "")}`}
                        className="text-sm sm:text-base font-semibold text-royal-900 hover:text-gold-600"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-ivory-50 border border-gold-400/30">
                <div className="w-11 h-11 rounded-xl bg-royal-800 text-gold-300 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-royal-900/60 font-medium">
                    Official Portal
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-royal-900">
                    {BRAND_INFO.website}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Confidential Callback Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-ivory-50 border border-gold-400/35 shadow-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-royal-800 text-gold-300 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-royal-900">
                    Confidential Request Received
                  </h3>
                  <p className="text-sm sm:text-base text-royal-900/75 max-w-md mx-auto">
                    Thank you, {formData.familyName || "esteemed family"}. A
                    Senior Relationship Director will connect with you discreetly
                    at your preferred time.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full border border-gold-400/50 text-sm font-medium text-royal-900 hover:bg-ivory-100"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-royal-900">
                      Request a Private Callback
                    </h3>
                    <p className="text-xs sm:text-sm text-royal-900/65 mt-1">
                      100% confidential. Your information is never shared or
                      displayed publicly.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
                        Your Name / Family Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Mr. R. K. Aggarwal"
                        value={formData.familyName}
                        onChange={(e) =>
                          setFormData({ ...formData, familyName: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="family@domain.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
                        Community Preference
                      </label>
                      <select
                        value={formData.community}
                        onChange={(e) =>
                          setFormData({ ...formData, community: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
                      >
                        {COMMUNITIES.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                        <option value="Other Distinguished Family">
                          Other Distinguished Family
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-royal-900/75 mb-1.5">
                      Brief Note / Alliance Expectations
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share preferences regarding education, business background, or location (India / NRI)..."
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-ivory-100/70 border border-gold-400/30 focus:outline-none focus:border-royal-800 text-sm"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {/* <button
                      type="submit"
                      className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-royal-800 text-ivory-50 font-medium text-sm hover:bg-royal-700 transition-colors border border-gold-400/40"
                    >
                      <Send className="w-4 h-4 text-gold-300" />
                      <span>Submit Confidential Inquiry</span>
                    </button> */}

                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-ivory-100 text-royal-900 font-medium text-sm border border-gold-400/40 hover:bg-ivory-200/70 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-royal-800" />
                      <span>WhatsApp Desk</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
