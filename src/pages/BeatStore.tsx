import React, { useState, useMemo } from "react";
import { Search, Filter, SlidersHorizontal, Grid, List as ListIcon, X } from "lucide-react";
import BeatCard from "../components/BeatCard";
import { FEATURED_BEATS } from "../constants";
import { motion, AnimatePresence } from "motion/react";

export default function BeatStore() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedGenre, setSelectedGenre] = useState<string>("All");
  const [showFilters, setShowFilters] = useState(false);

  const genres = ["All", "Trap", "Hip Hop", "Experimental", "R&B", "Drill"];

  const filteredBeats = useMemo(() => {
    return FEATURED_BEATS.filter((beat) => {
      const matchesSearch = beat.title.toLowerCase().includes(search.toLowerCase()) || 
                           beat.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesGenre = selectedGenre === "All" || beat.genre === selectedGenre;
      return matchesSearch && matchesGenre;
    });
  }, [search, selectedGenre]);

  return (
    <div className="pt-32 pb-40 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
        <div>
          <h1 className="text-5xl md:text-7xl font-black mb-4">The Vault</h1>
          <p className="text-brand-accent/60 font-mono tracking-widest uppercase text-xs">Explore the analog collection</p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent/40 group-focus-within:text-brand-accent transition-colors" size={18} />
            <input
              type="text"
              placeholder="SEARCH BEATS..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-14 pl-12 pr-6 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent/40 transition-all w-full md:w-80 font-bold uppercase tracking-widest text-sm"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`h-14 px-6 rounded-xl border border-white/10 flex items-center gap-2 font-bold uppercase tracking-widest text-sm transition-all ${showFilters ? 'bg-brand-accent text-brand-black' : 'hover:bg-white/5'}`}
            >
              <SlidersHorizontal size={18} /> Filters
            </button>
            <div className="bg-white/5 p-1 rounded-xl flex items-center gap-1">
              <button 
                onClick={() => setView("grid")}
                className={`p-3 rounded-lg transition-all ${view === "grid" ? 'bg-brand-accent text-brand-black' : 'text-brand-accent/40 hover:text-brand-accent'}`}
              >
                <Grid size={18} />
              </button>
              <button 
                onClick={() => setView("list")}
                className={`p-3 rounded-lg transition-all ${view === "list" ? 'bg-brand-accent text-brand-black' : 'text-brand-accent/40 hover:text-brand-accent'}`}
              >
                <ListIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-12"
          >
            <div className="p-8 glass rounded-2xl border-white/5 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h4 className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40 mb-4">Genre</h4>
                <div className="flex flex-wrap gap-2">
                  {genres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => setSelectedGenre(genre)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${selectedGenre === genre ? 'bg-brand-accent text-brand-black' : 'bg-white/5 hover:bg-white/10'}`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40 mb-4">BPM Range</h4>
                <input type="range" className="w-full accent-brand-accent" />
              </div>

              <div>
                <h4 className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40 mb-4">Mood</h4>
                <select className="w-full h-10 bg-white/5 border border-white/10 rounded-lg px-4 text-xs font-bold uppercase tracking-widest outline-none">
                  <option>All Moods</option>
                  <option>Dark</option>
                  <option>Aggressive</option>
                  <option>Chill</option>
                </select>
              </div>

              <div className="flex items-end">
                <button 
                  onClick={() => {
                    setSelectedGenre("All");
                    setSearch("");
                  }}
                  className="w-full h-10 border border-white/10 hover:bg-white/5 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  <X size={14} /> Reset Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {filteredBeats.length > 0 ? (
        <div className={view === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "flex flex-col gap-4"}>
          {filteredBeats.map((beat) => (
            <BeatCard key={beat.id} beat={beat} />
          ))}
        </div>
      ) : (
        <div className="py-40 text-center">
          <h3 className="text-2xl font-bold mb-4">No beats found matching your search.</h3>
          <p className="text-brand-accent/40">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
}
