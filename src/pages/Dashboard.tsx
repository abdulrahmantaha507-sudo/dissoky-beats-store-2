import { ShoppingBag, Download, Music, User as UserIcon, Settings, LogOut } from "lucide-react";
import { FEATURED_BEATS } from "../constants";
import { motion } from "motion/react";
import { toast } from "sonner";

export default function Dashboard() {
  const purchasedBeats = FEATURED_BEATS.slice(0, 1); // Mock purchased beat

  const handleLogout = () => {
    toast.success("Logged out successfully.");
  };

  return (
    <div className="pt-32 pb-40 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h1 className="text-5xl md:text-7xl font-black mb-4">The Empire</h1>
          <p className="text-brand-accent/60 font-mono tracking-widest uppercase text-xs">Your personal collection</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="font-bold uppercase tracking-tight">Artist Name</p>
            <p className="text-xs opacity-40 font-mono">EMPEROR LEVEL</p>
          </div>
          <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <UserIcon size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button className="w-full h-14 px-6 rounded-xl bg-brand-accent text-brand-black flex items-center gap-4 font-bold uppercase tracking-widest text-sm transition-all">
            <ShoppingBag size={20} /> My Purchases
          </button>
          <button className="w-full h-14 px-6 rounded-xl hover:bg-white/5 text-brand-accent/60 flex items-center gap-4 font-bold uppercase tracking-widest text-sm transition-all">
            <Settings size={20} /> Settings
          </button>
          <button 
            onClick={handleLogout}
            className="w-full h-14 px-6 rounded-xl hover:bg-red-500/10 text-red-500/60 hover:text-red-500 flex items-center gap-4 font-bold uppercase tracking-widest text-sm transition-all"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="glass-dark rounded-3xl border border-white/5 overflow-hidden">
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-bold uppercase tracking-widest text-sm">Purchased Beats</h3>
              <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest">{purchasedBeats.length} ITEMS</span>
            </div>

            <div className="divide-y divide-white/5">
              {purchasedBeats.map((beat) => (
                <div key={beat.id} className="p-8 flex flex-col md:flex-row md:items-center gap-8 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-6 flex-1">
                    <img src={beat.coverUrl} className="w-20 h-20 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-xl font-bold uppercase tracking-tight mb-1">{beat.title}</h4>
                      <p className="text-xs opacity-40 font-mono uppercase tracking-widest mb-4">UNLIMITED LICENSE</p>
                      <div className="flex items-center gap-4 text-[10px] font-mono opacity-40 uppercase tracking-widest">
                        <span className="flex items-center gap-1"><Music size={12} /> {beat.bpm} BPM</span>
                        <span>{beat.key}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button className="flex-1 md:flex-none h-12 px-8 bg-white/5 hover:bg-white/10 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all">
                      <Download size={16} /> Download Files
                    </button>
                    <button className="h-12 w-12 bg-white/5 hover:bg-brand-accent hover:text-brand-black rounded-xl flex items-center justify-center transition-all">
                      <Music size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {purchasedBeats.length === 0 && (
              <div className="py-40 text-center opacity-40">
                <p className="font-mono tracking-widest uppercase text-xs">No purchases yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
