import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, User, Menu, X, Music } from "lucide-react";
import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { items } = useCart();
  const location = useLocation();

  const navLinks = [
    { name: "Beats", path: "/beats" },
    { name: "Licenses", path: "/licenses" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-accent text-brand-black flex items-center justify-center rounded-sm group-hover:rotate-12 transition-transform">
            <Music size={24} fill="currentColor" />
          </div>
          <span className="text-2xl font-display font-black tracking-tighter">DISSOKY</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium uppercase tracking-widest hover:text-white transition-colors ${
                location.pathname === link.path ? "text-white" : "text-brand-accent/60"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
            <ShoppingCart size={20} />
            {items.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-accent text-brand-black text-[10px] font-bold flex items-center justify-center rounded-full">
                {items.length}
              </span>
            )}
          </Link>
          <Link to="/login" className="hidden md:flex items-center gap-2 p-2 hover:bg-white/5 rounded-full transition-colors">
            <User size={20} />
          </Link>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass-dark border-b border-white/5 px-4 py-8 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-xl font-display font-bold uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-xl font-display font-bold uppercase tracking-widest"
            >
              <User size={24} /> Account
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
