import { useAudio } from "../contexts/AudioContext";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { formatTime } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export default function AudioPlayer() {
  const {
    currentBeat,
    isPlaying,
    togglePlay,
    progress,
    duration,
    seek,
    volume,
    setVolume,
  } = useAudio();

  if (!currentBeat) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 glass-dark z-50 px-4 py-3 md:px-8"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Info */}
        <div className="flex items-center gap-3 min-w-0 flex-1 md:flex-none">
          <img
            src={currentBeat.coverUrl}
            alt={currentBeat.title}
            className="w-12 h-12 rounded object-cover"
          />
          <div className="min-w-0">
            <h4 className="text-sm font-bold truncate uppercase">{currentBeat.title}</h4>
            <p className="text-xs text-brand-accent/60 truncate">DISSOKY • {currentBeat.bpm} BPM</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-1 flex-1 max-w-xl">
          <div className="flex items-center gap-6">
            <button className="text-brand-accent/40 hover:text-brand-accent transition-colors">
              <SkipBack size={20} />
            </button>
            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-brand-accent text-brand-black flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
            </button>
            <button className="text-brand-accent/40 hover:text-brand-accent transition-colors">
              <SkipForward size={20} />
            </button>
          </div>
          
          <div className="w-full flex items-center gap-3 text-[10px] font-mono opacity-60">
            <span>{formatTime(progress)}</span>
            <div 
              className="relative flex-1 h-1 bg-white/10 rounded-full cursor-pointer group"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const percent = (e.clientX - rect.left) / rect.width;
                seek(percent);
              }}
            >
              <div 
                className="absolute top-0 left-0 h-full bg-brand-accent rounded-full"
                style={{ width: `${(progress / duration) * 100}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-brand-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                style={{ left: `${(progress / duration) * 100}%` }}
              />
            </div>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Volume & Actions */}
        <div className="hidden md:flex items-center gap-4 min-w-[150px] justify-end">
          <div className="flex items-center gap-2 group">
            <button onClick={() => setVolume(volume === 0 ? 0.8 : 0)}>
              {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-brand-accent"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
