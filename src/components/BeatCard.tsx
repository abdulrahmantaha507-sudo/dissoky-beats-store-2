import { Beat } from "../types";
import { useAudio } from "../contexts/AudioContext";
import { useCart } from "../contexts/CartContext";
import { Play, Pause, ShoppingCart, Info, Activity, Music } from "lucide-react";
import { formatPrice } from "../lib/utils";
import { motion } from "motion/react";

interface BeatCardProps {
  beat: Beat;
  key?: string | number;
}

export default function BeatCard({ beat }: BeatCardProps) {
  const { currentBeat, isPlaying, playBeat } = useAudio();
  const { addToCart } = useCart();

  const isCurrent = currentBeat?.id === beat.id;
  const isActive = isCurrent && isPlaying;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group glass-dark rounded-xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={beat.coverUrl}
          alt={beat.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button
            onClick={() => playBeat(beat)}
            className="w-14 h-14 rounded-full bg-brand-accent text-brand-black flex items-center justify-center hover:scale-110 transition-transform shadow-2xl"
          >
            {isActive ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
          </button>
        </div>
        
        {isActive && (
          <div className="absolute bottom-2 right-2 flex items-end gap-0.5 h-6">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                animate={{ height: [4, 16, 8, 20, 6] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                className="w-1 bg-brand-accent rounded-full"
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-lg truncate uppercase tracking-tight">{beat.title}</h3>
          <span className="text-brand-accent font-mono text-sm font-bold">{formatPrice(beat.price)}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-brand-accent/60 flex items-center gap-1">
            <Activity size={10} /> {beat.bpm} BPM
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-brand-accent/60 flex items-center gap-1">
            <Music size={10} /> {beat.key}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => addToCart(beat, 'basic')}
            className="flex-1 h-10 bg-white/5 hover:bg-brand-accent hover:text-brand-black transition-all rounded-lg flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest"
          >
            <ShoppingCart size={14} /> Add to Cart
          </button>
          <button className="w-10 h-10 bg-white/5 hover:bg-white/10 transition-all rounded-lg flex items-center justify-center">
            <Info size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
