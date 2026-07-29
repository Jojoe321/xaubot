"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/header";
import { MOCK_ACTIVE_SIGNALS, SMCSignal } from "@/data/smc-signals-data";
import { Zap, ShieldCheck, CheckCircle2, XCircle, Clock, ArrowRight, Filter, ChevronRight, Layers, BarChart2, Target } from "lucide-react";
import Link from "next/link";

export default function SignalsPage() {
  const [selectedSignal, setSelectedSignal] = useState<SMCSignal>(MOCK_ACTIVE_SIGNALS[0]);
  const [filterType, setFilterType] = useState<string>("ALL");

  const filteredSignals = MOCK_ACTIVE_SIGNALS.filter((s) => {
    if (filterType === "BUY") return s.type.includes("BUY");
    if (filterType === "SELL") return s.type.includes("SELL");
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <Header />

      <main className="flex-1 p-3 md:p-5 max-w-[1700px] w-full mx-auto space-y-4">
        {/* Page Title & Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-1">
              <span>SMC PLATFORM</span>
              <span>/</span>
              <span className="text-amber-400 font-semibold">LIVE SIGNALS</span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>XAUUSD Institutional Trading Signals</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                LIVE STREAM
              </span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/signals/history"
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-amber-400 font-mono text-xs rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span>Signal History & CSV Export →</span>
            </Link>
          </div>
        </div>

        {/* Signals Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Left 4 Cols: Active Signals Feed List */}
          <div className="lg:col-span-4 space-y-3">
            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 flex items-center justify-between font-mono text-xs">
              <span className="text-slate-300 font-bold">Active Signal Stream</span>
              <div className="flex items-center gap-1">
                {["ALL", "BUY", "SELL"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilterType(f)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                      filterType === f
                        ? "bg-amber-500 text-slate-950"
                        : "bg-slate-950 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredSignals.map((sig) => (
                <div
                  key={sig.id}
                  onClick={() => setSelectedSignal(sig)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer font-mono ${
                    selectedSignal.id === sig.id
                      ? "bg-gradient-to-r from-slate-900 to-amber-950/20 border-amber-500/50 shadow-lg shadow-amber-500/10"
                      : "bg-slate-900/60 border-slate-800 hover:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          sig.type.includes("BUY")
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                        }`}
                      >
                        {sig.type}
                      </span>
                      <span className="text-xs text-slate-400 font-bold">{sig.symbol}</span>
                    </div>

                    <span className="text-xs font-bold text-amber-400">{sig.confidence}% CONFIDENCE</span>
                  </div>

                  <div className="flex items-baseline justify-between text-xs my-2">
                    <span className="text-slate-400">Entry Target:</span>
                    <span className="text-amber-400 font-bold">${sig.entryZone.target.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                    <span>R:R 1:{sig.riskReward}</span>
                    <span>TF: {sig.timeframe}</span>
                    <span className="text-emerald-400 font-bold">{sig.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 8 Cols: Detailed Signal Setup Inspector */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
            
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`px-2.5 py-0.5 rounded font-mono font-bold text-xs ${
                      selectedSignal.type.includes("BUY")
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    }`}
                  >
                    {selectedSignal.type}
                  </span>
                  <span className="text-xs font-mono text-slate-400">ID: #{selectedSignal.id}</span>
                  <span className="text-xs font-mono text-slate-400">• Timeframe: {selectedSignal.timeframe}</span>
                </div>
                <h2 className="text-2xl font-extrabold text-white">
                  XAUUSD Institutional Setup Analysis
                </h2>
              </div>

              <div className="text-right font-mono">
                <div className="text-sm font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/20">
                  CONFIDENCE: {selectedSignal.confidence}%
                </div>
                <div className="text-xs text-slate-400 mt-1">Risk:Reward 1:{selectedSignal.riskReward}</div>
              </div>
            </div>

            {/* Price Targets Grid */}
            {/* Price & Entry Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-slate-400 mb-1">ENTRY RANGE (OANDA:XAUUSD)</div>
                <div className="text-base font-extrabold text-amber-400">
                  ${selectedSignal.entryZone.min.toFixed(2)} - ${selectedSignal.entryZone.max.toFixed(2)}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Target Spot: ${selectedSignal.entryZone.target.toFixed(2)}</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-slate-400 mb-1">STOP LOSS (SL)</div>
                <div className="text-base font-extrabold text-rose-400">
                  ${selectedSignal.stopLoss.toFixed(2)}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Risk Protection: 64 Pips</div>
              </div>
            </div>

            {/* Prominent Horizontal Take Profit Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/60 via-slate-950 to-emerald-950/60 border border-emerald-500/40 shadow-lg shadow-emerald-500/10 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-emerald-400 font-extrabold uppercase tracking-wider flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-400 animate-pulse" />
                  Take Profit Targets (Targeting EQH Liquidity)
                </span>
                <span className="text-slate-400 text-[11px]">Max Extension: +338 Pips</span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center font-mono pt-1">
                <div className="p-3 rounded-xl bg-slate-950/90 border border-emerald-500/30">
                  <div className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider">TP1 Target</div>
                  <div className="text-lg font-black text-emerald-400">${selectedSignal.takeProfit1.toFixed(2)}</div>
                  <div className="text-[10px] text-slate-400">+108 Pips (1:1.7 RR)</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/90 border border-cyan-500/30">
                  <div className="text-[11px] text-cyan-300 font-bold uppercase tracking-wider">TP2 Target</div>
                  <div className="text-lg font-black text-cyan-400">${selectedSignal.takeProfit2.toFixed(2)}</div>
                  <div className="text-[10px] text-slate-400">+228 Pips (1:3.5 RR)</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/90 border border-amber-500/40 bg-amber-500/5">
                  <div className="text-[11px] text-amber-300 font-bold uppercase tracking-wider">TP3 Target (EQH Sweep)</div>
                  <div className="text-lg font-black text-amber-400">${selectedSignal.takeProfit3.toFixed(2)}</div>
                  <div className="text-[10px] text-amber-300/80 font-semibold">+338 Pips (1:5.2 RR)</div>
                </div>
              </div>
            </div>

            {/* 4-Point Confluence Validation Box */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                SMC 4-Point Confluence Validation
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                {[
                  { title: "H4 Institutional Trend Alignment", passed: selectedSignal.confluences.h4TrendAligned, desc: "H4 Market structure is bullish." },
                  { title: "Order Block Touch / Mitigation", passed: selectedSignal.confluences.orderBlockTap, desc: "Price tapped H1 Bullish OB." },
                  { title: "Fair Value Gap (FVG) Imbalance Fill", passed: selectedSignal.confluences.fvgFilled, desc: "M15 FVG gap completely rebalanced." },
                  { title: "Liquidity Sweep Trigger", passed: selectedSignal.confluences.liquiditySwept, desc: "Asian Low liquidity pool swept at 2379.80." },
                  { title: "Lower TF CHoCH Confirmation", passed: selectedSignal.confluences.chochConfirmed, desc: "M15 bullish CHoCH shift validated." },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                      item.passed
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                        : "bg-slate-950 border-slate-800 text-slate-500"
                    }`}
                  >
                    {item.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-bold text-slate-200">{item.title}</div>
                      <div className="text-[11px] text-slate-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Institutional Context Reasoning */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <h4 className="text-xs font-mono font-bold text-amber-400">Institutional Strategy Context:</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {selectedSignal.reasoning} Reference Order Block: <strong className="font-mono text-amber-300">{selectedSignal.orderBlockRef}</strong>.
              </p>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
