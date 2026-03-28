import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, Music, Shield, Zap, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import BeatCard from "../components/BeatCard";
import { FEATURED_BEATS } from "../constants";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Welcome to the Analog Empire. Check your inbox.");
    setEmail("");
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image - Using placeholder but user should replace with their dynamic bg */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/dark-analog/1920/1080"
            alt="Background"
            className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/20 via-brand-black/60 to-brand-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full border border-white/10 text-[10px] font-mono tracking-[0.3em] uppercase mb-6 bg-white/5 backdrop-blur-sm">
              Analog • Dark • Experimental
            </span>
            <h1 className="text-6xl md:text-9xl font-black mb-8 leading-[0.85] tracking-tighter">
              THE ANALOG <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-white/40">EMPEROR</span>
            </h1>
            <p className="max-w-xl mx-auto text-brand-accent/60 mb-12 text-lg md:text-xl font-light tracking-wide">
              High-end sonic textures for the modern visionary. <br className="hidden md:block" />
              Elevate your sound with the signature DISSOKY aesthetic.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link
                to="/beats"
                className="w-full md:w-auto h-16 px-10 bg-brand-accent text-brand-black rounded-full flex items-center justify-center gap-3 font-bold uppercase tracking-widest hover:scale-105 transition-transform"
              >
                Browse Beats <ArrowRight size={20} />
              </Link>
              <button className="w-full md:w-auto h-16 px-10 border border-white/10 hover:bg-white/5 rounded-full flex items-center justify-center gap-3 font-bold uppercase tracking-widest transition-colors">
                Download Free Beat <Download size={20} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border border-white/20 flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-brand-accent rounded-full" />
        </motion.div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-24 opacity-40 grayscale">
          <div className="flex items-center gap-2 font-display font-bold text-xl">50+ ARTISTS SERVED</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl">100% ROYALTY FREE</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl">INSTANT DELIVERY</div>
        </div>
      </section>

      {/* Featured Beats */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-4">Trending Sounds</h2>
            <p className="text-brand-accent/60 font-mono tracking-widest uppercase text-xs">The latest from the laboratory</p>
          </div>
          <Link to="/beats" className="text-sm font-bold uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2 group">
            View All Beats <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_BEATS.map((beat) => (
            <BeatCard key={beat.id} beat={beat} />
          ))}
        </div>
      </section>

      {/* Features / Why Us */}
      <section className="py-24 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-8 glass rounded-2xl border-white/5">
            <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 text-brand-accent">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Instant Access</h3>
            <p className="text-brand-accent/60 text-sm leading-relaxed">
              Download your files immediately after purchase. No waiting, no delays. Start creating right away.
            </p>
          </div>
          <div className="p-8 glass rounded-2xl border-white/5">
            <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 text-brand-accent">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Secure Licensing</h3>
            <p className="text-brand-accent/60 text-sm leading-relaxed">
              Professional contracts included with every purchase. Clear terms, no hidden clauses.
            </p>
          </div>
          <div className="p-8 glass rounded-2xl border-white/5">
            <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 text-brand-accent">
              <Music size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Analog Warmth</h3>
            <p className="text-brand-accent/60 text-sm leading-relaxed">
              Every beat is processed through high-end analog gear for that authentic, gritty texture.
            </p>
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="relative p-12 md:p-24 rounded-[3rem] overflow-hidden bg-brand-accent text-brand-black">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Mail size={200} />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">JOIN THE <br /> INNER CIRCLE</h2>
            <p className="text-brand-black/70 mb-10 text-lg font-medium">
              Get a free beat pack instantly + exclusive discounts and early access to new drops.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                placeholder="ENTER YOUR EMAIL"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-16 px-8 bg-brand-black text-white rounded-full focus:outline-none focus:ring-2 ring-brand-black/20 placeholder:text-white/30 font-bold tracking-widest"
              />
              <button
                type="submit"
                className="h-16 px-10 bg-brand-black text-white rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform"
              >
                Join Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
