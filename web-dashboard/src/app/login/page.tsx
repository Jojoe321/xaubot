"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Shield, TrendingUp, Zap, CheckCircle2, Lock, Mail, ArrowRight, Activity, BarChart2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("trader@smc-intelligence.com");
  const [password, setPassword] = useState("••••••••••••");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      login(email, email.split("@")[0] || "Retail Trader");
    }, 600);
  };

  const handleDemoLogin = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      login("demo.trader@smc-intelligence.com", "Demo Retail Trader");
    }, 400);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative overflow-y-auto bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950 font-sans p-4">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/20 via-yellow-600/10 to-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-amber-600/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10">
        
        {/* Left Side: Product Branding & Features */}
        <div className="md:col-span-7 flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-2xl">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                  SMC Intelligence
                </h1>
                <p className="text-xs text-amber-400/80 font-mono font-medium">XAUUSD SIGNAL PLATFORM v1.0 MVP</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-3">
              Institutional Smart Money Signals for Retail Traders
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Gain institutional-grade clarity on Gold (XAUUSD). Spot Order Blocks, Liquidity Sweeps, Fair Value Gaps, and High-Confluence Setup signals in real-time.
            </p>

            <div className="space-y-3.5 mb-8">
              {[
                { title: "Institutional Bias Engine", desc: "H4/H1 structure alignment & Liquidity Pool tracking." },
                { title: "SMC Confluence Checklist", desc: "4-point validation before any signal trigger." },
                { title: "Precision XAUUSD Signals", desc: "Exact Entry, SL, and TP1/TP2/TP3 targets with custom R:R." },
                { title: "Live Real-Time Alerts", desc: "Instant audio & visual alerts for sweeps and structure breaks." },
              ].map((feat, i) => (
                <div key={i} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold text-slate-200">{feat.title}: </span>
                    <span className="text-xs text-slate-400">{feat.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5 text-amber-400/90">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              LIVE XAUUSD STREAM
            </span>
            <span>Target: Retail Traders</span>
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="md:col-span-5 flex flex-col justify-center p-6 md:p-8 rounded-2xl bg-slate-900/80 border border-amber-500/20 backdrop-blur-xl shadow-2xl relative">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-1">Trader Login</h3>
            <p className="text-xs text-slate-400">Access your SMC Intelligence terminal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-2.5 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-600 outline-none transition-all"
                  placeholder="trader@smc-intelligence.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-lg py-2.5 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-600 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-lg transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {isSubmitting ? (
                <Activity className="w-4 h-4 animate-spin text-slate-950" />
              ) : (
                <>
                  <span>Sign In to Terminal</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-mono tracking-wider">
              <span className="bg-slate-900 px-2 text-slate-500">Or Instant Access</span>
            </div>
          </div>

          <button
            onClick={handleDemoLogin}
            disabled={isSubmitting}
            className="w-full py-2 px-4 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/30 text-slate-300 font-medium text-xs rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Enter as Retail Demo Trader</span>
          </button>

          <p className="text-[11px] text-slate-500 text-center mt-6">
            SMC Intelligence v1.0 MVP • Dedicated to XAUUSD
          </p>
        </div>
      </div>
    </div>
  );
}
