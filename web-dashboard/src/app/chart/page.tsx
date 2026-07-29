"use client";

import React from "react";
import { Header } from "@/components/dashboard/header";
import { SMCChart } from "@/components/smc/smc-chart";
import { MOCK_ORDER_BLOCKS, MOCK_FVGS, MOCK_LIQUIDITY_POOLS } from "@/data/smc-signals-data";
import { Layers, ShieldCheck, Zap, Activity } from "lucide-react";
import Link from "next/link";

export default function LiveChartPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans">
      <Header />

      <main className="flex-1 p-3 md:p-5 max-w-[1700px] w-full mx-auto space-y-4">
        {/* Page Title & Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-1">
              <span>SMC PLATFORM</span>
              <span>/</span>
              <span className="text-amber-400 font-semibold">LIVE XAUUSD CHART</span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>Institutional SMC Live Chart</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                XAUUSD
              </span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/smc-analysis"
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-mono rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>Deep SMC Analysis</span>
            </Link>
            <Link
              href="/signals"
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Active Signals</span>
            </Link>
          </div>
        </div>

        {/* Main Grid: Chart + Sidebar Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Main 9 Cols: Chart Display */}
          <div className="lg:col-span-9 flex flex-col h-[580px]">
            <SMCChart initialTimeframe="M15" />
          </div>

          {/* Right 3 Cols: Active SMC Levels Panel */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* Active Order Blocks Panel */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
              <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Active Order Blocks
              </h2>
              <div className="space-y-2 font-mono text-xs">
                {MOCK_ORDER_BLOCKS.map((ob) => (
                  <div
                    key={ob.id}
                    className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className={`font-bold ${
                          ob.type === "BULLISH_OB" ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {ob.timeframe} {ob.type === "BULLISH_OB" ? "Bullish OB" : "Bearish OB"}
                      </span>
                      <span className="text-slate-500 text-[10px]">{ob.status}</span>
                    </div>
                    <div className="text-amber-400 font-bold">
                      ${ob.low.toFixed(2)} - ${ob.high.toFixed(2)}
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center justify-between">
                      <span>Mid: ${ob.mid.toFixed(2)}</span>
                      <span>Touches: {ob.touchCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Liquidity Map Quick View */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
              <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                Target Liquidity Pools
              </h2>
              <div className="space-y-2 font-mono text-xs">
                {MOCK_LIQUIDITY_POOLS.map((liq) => (
                  <div
                    key={liq.id}
                    className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-slate-200">{liq.label}</div>
                      <div className="text-slate-500 text-[10px]">{liq.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-amber-400 font-bold">${liq.price.toFixed(2)}</div>
                      <div className="text-[10px]">
                        {liq.swept ? (
                          <span className="text-emerald-400 font-semibold">SWEPT ✓</span>
                        ) : (
                          <span className="text-slate-500">PENDING TARGET</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
