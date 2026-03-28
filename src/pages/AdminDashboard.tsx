import { useState } from "react";
import { LayoutDashboard, Music, Users, ShoppingBag, Plus, Trash2, Edit, Download, Mail } from "lucide-react";
import { FEATURED_BEATS } from "../constants";
import { formatPrice } from "../lib/utils";
import { motion } from "motion/react";
import { toast } from "sonner";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"beats" | "users" | "orders" | "emails">("beats");

  const tabs = [
    { id: "beats", name: "Beats", icon: Music },
    { id: "users", name: "Users", icon: Users },
    { id: "orders", name: "Orders", icon: ShoppingBag },
    { id: "emails", name: "Email Leads", icon: Mail },
  ];

  const handleDelete = (id: string) => {
    toast.error("Beat deleted from the Empire.");
  };

  return (
    <div className="pt-32 pb-40 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h1 className="text-5xl md:text-7xl font-black mb-4">Command Center</h1>
          <p className="text-brand-accent/60 font-mono tracking-widest uppercase text-xs">Admin Management Portal</p>
        </div>
        
        <button className="h-14 px-8 bg-brand-accent text-brand-black rounded-xl font-bold uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-transform">
          <Plus size={20} /> Upload New Beat
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full h-14 px-6 rounded-xl flex items-center gap-4 font-bold uppercase tracking-widest text-sm transition-all ${
                activeTab === tab.id ? "bg-brand-accent text-brand-black" : "hover:bg-white/5 text-brand-accent/60"
              }`}
            >
              <tab.icon size={20} /> {tab.name}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="glass-dark rounded-3xl border border-white/5 overflow-hidden">
            {activeTab === "beats" && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">
                      <th className="px-8 py-6">Beat</th>
                      <th className="px-8 py-6">Price</th>
                      <th className="px-8 py-6">Stats</th>
                      <th className="px-8 py-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {FEATURED_BEATS.map((beat) => (
                      <tr key={beat.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <img src={beat.coverUrl} className="w-12 h-12 rounded object-cover" />
                            <div>
                              <p className="font-bold uppercase tracking-tight">{beat.title}</p>
                              <p className="text-xs opacity-40">{beat.bpm} BPM • {beat.key}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 font-mono font-bold text-brand-accent">{formatPrice(beat.price)}</td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4 text-xs opacity-40">
                            <span>12 Sales</span>
                            <span>450 Plays</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors"><Edit size={16} /></button>
                            <button onClick={() => handleDelete(beat.id)} className="p-2 hover:bg-red-500/10 text-red-500/60 hover:text-red-500 rounded-lg transition-colors"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "emails" && (
              <div className="p-12 text-center">
                <Mail size={48} className="mx-auto mb-6 opacity-20" />
                <h3 className="text-xl font-bold mb-4">Email Leads Collection</h3>
                <p className="text-brand-accent/40 mb-8">Export your collected emails for marketing campaigns.</p>
                <button className="h-12 px-8 border border-white/10 hover:bg-white/5 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 mx-auto">
                  <Download size={16} /> Export CSV List
                </button>
              </div>
            )}

            {(activeTab === "users" || activeTab === "orders") && (
              <div className="py-40 text-center opacity-40">
                <p className="font-mono tracking-widest uppercase text-xs">No data available yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
