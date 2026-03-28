import { Link } from "react-router-dom";
import { Music, Instagram, Twitter, Youtube, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/5 pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-8 group">
              <div className="w-10 h-10 bg-brand-accent text-brand-black flex items-center justify-center rounded-sm group-hover:rotate-12 transition-transform">
                <Music size={24} fill="currentColor" />
              </div>
              <span className="text-3xl font-display font-black tracking-tighter">DISSOKY</span>
            </Link>
            <p className="max-w-sm text-brand-accent/40 text-sm leading-relaxed mb-8">
              The Analog Emperor. Dark, experimental, and authentic sonic textures for the next generation of music creators.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-black transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-accent hover:text-brand-black transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold uppercase tracking-widest mb-8 text-sm">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/beats" className="text-brand-accent/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">Beats</Link></li>
              <li><Link to="/licenses" className="text-brand-accent/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">Licenses</Link></li>
              <li><Link to="/about" className="text-brand-accent/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">About</Link></li>
              <li><Link to="/contact" className="text-brand-accent/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold uppercase tracking-widest mb-8 text-sm">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/faq" className="text-brand-accent/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">FAQ</Link></li>
              <li><Link to="/privacy" className="text-brand-accent/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-brand-accent/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">Terms of Service</Link></li>
              <li><a href="mailto:support@dissoky.com" className="text-brand-accent/40 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold flex items-center gap-2"><Mail size={14} /> Email Us</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6 text-[10px] font-mono tracking-[0.3em] uppercase opacity-30">
          <p>© 2026 DISSOKY. ALL RIGHTS RESERVED.</p>
          <p>DESIGNED FOR THE ANALOG EMPIRE.</p>
        </div>
      </div>
    </footer>
  );
}
