import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Music, ArrowRight, Github } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login for now
    toast.success(isLogin ? "Welcome back, Emperor." : "Account created. Welcome to the Empire.");
    navigate("/");
  };

  return (
    <div className="pt-40 pb-60 max-w-7xl mx-auto px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass p-10 rounded-3xl border-white/5"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-brand-accent text-brand-black flex items-center justify-center rounded-xl mx-auto mb-6">
            <Music size={32} fill="currentColor" />
          </div>
          <h1 className="text-3xl font-black mb-2 uppercase tracking-tight">
            {isLogin ? "Empire Login" : "Join the Empire"}
          </h1>
          <p className="text-brand-accent/40 text-sm font-mono tracking-widest uppercase">
            {isLogin ? "Enter your credentials" : "Create your account"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40 ml-4">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-14 pl-12 pr-6 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent/40 transition-all font-bold tracking-widest text-sm"
                placeholder="EMAIL@EXAMPLE.COM"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40 ml-4">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-14 pl-12 pr-6 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent/40 transition-all font-bold tracking-widest text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-14 bg-brand-accent text-brand-black rounded-xl font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {isLogin ? "Login" : "Sign Up"} <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-brand-accent/40 text-sm mb-4">
            {isLogin ? "New to the Empire?" : "Already a member?"}
          </p>
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm font-bold uppercase tracking-widest hover:text-white transition-colors"
          >
            {isLogin ? "Create an Account" : "Login to Empire"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
