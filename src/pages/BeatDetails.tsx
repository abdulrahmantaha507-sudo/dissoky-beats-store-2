import { useParams, Link } from "react-router-dom";
import { FEATURED_BEATS, LICENSES } from "../constants";
import { useAudio } from "../contexts/AudioContext";
import { useCart } from "../contexts/CartContext";
import { Play, Pause, ShoppingCart, Music, Activity, Calendar, ShieldCheck, ArrowLeft, Check } from "lucide-react";
import { formatPrice } from "../lib/utils";
import { motion } from "motion/react";
import { useState } from "react";

export default function BeatDetails() {
  const { id } = useParams();
  const { currentBeat, isPlaying, playBeat } = useAudio();
  const { addToCart } = useCart();
  const [selectedLicense, setSelectedLicense] = useState<'basic' | 'premium' | 'unlimited'>('basic');

  const beat = FEATURED_BEATS.find((b) => b.id === id) || FEATURED_BEATS[0];
  const isActive = currentBeat?.id === beat.id && isPlaying;

  return (
    <div className="pt-32 pb-40 max-w-7xl mx-auto px-4">
      <Link to="/beats" className="inline-flex items-center gap-2 text-brand-accent/40 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mb-12">
        <ArrowLeft size={16} /> Back to Store
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Visuals & Info */}
        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl group"
          >
            <img src={beat.coverUrl} alt={beat.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => playBeat(beat)}
                className="w-24 h-24 rounded-full bg-brand-accent text-brand-black flex items-center justify-center hover:scale-110 transition-transform"
              >
                {isActive ? <Pause size={40} fill="currentColor" /> : <Play size={40} fill="currentColor" className="ml-2" />}
              </button>
            </div>
          </motion.div>

          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter">{beat.title}</h1>
              <div className="flex flex-wrap gap-4">
                <span className="flex items-center gap-2 text-brand-accent/60 font-mono text-sm uppercase tracking-widest"><Activity size={16} /> {beat.bpm} BPM</span>
                <span className="flex items-center gap-2 text-brand-accent/60 font-mono text-sm uppercase tracking-widest"><Music size={16} /> {beat.key}</span>
                <span className="flex items-center gap-2 text-brand-accent/60 font-mono text-sm uppercase tracking-widest"><Calendar size={16} /> Released Mar 2026</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {beat.tags.map(tag => (
                <span key={tag} className="px-4 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-mono uppercase tracking-widest text-brand-accent/40">#{tag}</span>
              ))}
            </div>

            <p className="text-brand-accent/60 leading-relaxed max-w-xl">
              A dark, experimental sonic landscape crafted for visionaries. This beat features authentic analog textures, gritty low-end, and intricate rhythmic patterns. Perfect for trap, hip-hop, or cinematic projects.
            </p>
          </div>
        </div>

        {/* Right: Licensing & Purchase */}
        <div className="space-y-8">
          <div className="glass p-10 rounded-[3rem] border-white/5">
            <h3 className="text-2xl font-black mb-8 uppercase tracking-widest">Select License</h3>
            
            <div className="space-y-4 mb-12">
              {(Object.keys(LICENSES) as Array<keyof typeof LICENSES>).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedLicense(key)}
                  className={`w-full p-6 rounded-2xl border transition-all text-left flex items-center justify-between group ${
                    selectedLicense === key ? 'bg-brand-accent text-brand-black border-brand-accent' : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div>
                    <h4 className="font-bold uppercase tracking-widest mb-1">{LICENSES[key].name}</h4>
                    <ul className="text-[10px] font-mono uppercase tracking-widest opacity-60 space-y-1">
                      {LICENSES[key].features.map(f => <li key={f} className="flex items-center gap-1"><Check size={10} /> {f}</li>)}
                    </ul>
                  </div>
                  <span className="text-xl font-black">{formatPrice(LICENSES[key].price)}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => addToCart(beat, selectedLicense)}
              className="w-full h-16 bg-brand-accent text-brand-black rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform shadow-xl"
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>

            <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-mono uppercase opacity-30">
              <ShieldCheck size={14} /> Secure Encrypted Checkout
            </div>
          </div>

          <div className="p-8 glass-dark rounded-3xl border border-white/5">
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Bulk Discounts</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                <p className="text-brand-accent font-black text-lg">BUY 2 GET 1</p>
                <p className="text-[10px] opacity-40 uppercase tracking-widest">FREE BEAT</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                <p className="text-brand-accent font-black text-lg">BUY 3 GET 2</p>
                <p className="text-[10px] opacity-40 uppercase tracking-widest">FREE BEATS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
