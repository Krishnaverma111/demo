import React, { useState } from "react";
import { ArrowRight, Heart, MapPin, ShieldCheck, SlidersHorizontal } from "lucide-react";

const initialSearch = {
  lookingFor: "a bride",
  ageRange: "24 - 32",
  community: "Any community",
  location: "Any location",
};

export default function MatchSearch({ onSearch }) {
  const [search, setSearch] = useState(initialSearch);
  const [notice, setNotice] = useState("");

  const update = (key) => (event) => {
    setSearch({ ...search, [key]: event.target.value });
    setNotice("");
  };

  const submit = (event) => {
    event.preventDefault();
    setNotice(`We’ll curate ${search.lookingFor} matches for you.`);
    onSearch(`Match Search — ${search.lookingFor}, ${search.ageRange}`);
  };

  return (
    <section id="match-search" className="relative z-10 -mt-12 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={submit}
          className="rounded-[1.75rem] bg-white border border-red-100 shadow-[0_20px_70px_rgba(220,38,38,0.14)] p-5 sm:p-7 transition-transform duration-500 hover:-translate-y-1"
        >
          <div className="flex flex-col lg:flex-row lg:items-end gap-5">
            <div className="lg:w-1/4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-gold-600 mb-2">
                <Heart className="w-3.5 h-3.5 fill-gold-400" />
                Start with your preferences
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-royal-900">
                Find your meaningful match
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
              <label className="block">
                <span className="field-label">I am looking for</span>
                <select value={search.lookingFor} onChange={update("lookingFor")} className="field-input">
                  <option>a bride</option>
                  <option>a groom</option>
                  <option>a life partner</option>
                </select>
              </label>
              <label className="block">
                <span className="field-label">Age range</span>
                <select value={search.ageRange} onChange={update("ageRange")} className="field-input">
                  <option>24 - 32</option>
                  <option>28 - 36</option>
                  <option>32 - 40</option>
                  <option>40+</option>
                </select>
              </label>
              <label className="block">
                <span className="field-label">Community</span>
                <select value={search.community} onChange={update("community")} className="field-input">
                  <option>Any community</option>
                  <option>Punjabi</option>
                  <option>Aggarwal</option>
                  <option>Jain</option>
                  <option>Marwari</option>
                  <option>Maheshwari</option>
                </select>
              </label>
              <label className="block">
                <span className="field-label">Preferred location</span>
                <select value={search.location} onChange={update("location")} className="field-input">
                  <option>Any location</option>
                  <option>India</option>
                  <option>Delhi NCR</option>
                  <option>Mumbai</option>
                  <option>Global NRI</option>
                </select>
              </label>
            </div>

            <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-royal-800 text-ivory-50 font-semibold text-sm hover:bg-royal-700 transition-colors border border-gold-400/40">
              <SlidersHorizontal className="w-4 h-4 text-gold-300" />
              Let's Begin
              <ArrowRight className="w-4 h-4 text-gold-300" />
            </button>
          </div>

          <div className="mt-5 pt-4 border-t border-gold-400/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-royal-900/60">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-gold-600" /> Every profile is verified</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-gold-600" /> India & Global Indians</span>
            {notice && <span className="text-royal-800 font-semibold">{notice}</span>}
          </div>
        </form>
      </div>
    </section>
  );
}
