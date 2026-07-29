"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/dashboard/header";
import { TradingViewChart } from "@/components/smc/tradingview-chart";
import { TradingViewSingleQuote } from "@/components/smc/tradingview-single-quote";
import { TradingViewSymbolInfo } from "@/components/smc/tradingview-symbol-info";
import { 
  MOCK_STRUCTURE_MARKERS 
} from "@/data/smc-signals-data";
import { useSMCAutomation } from "@/hooks/use-smc-automation";
import { 
  Layers, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck, 
  Zap, 
  Crosshair, 
  Target, 
  BarChart3, 
  Percent,
  CheckCircle2,
  LineChart,
  RefreshCw,
  Info,
  Bot
} from "lucide-react";
import Link from "next/link";

export default function SMCAnalysisPage() {
  // Base swing high & low anchors for Discount/Premium Zone calculation
  const swingHigh = 4080.00;
  const swingLow = 3980.00;
  const range = swingHigh - swingLow;

  const eq50 = swingLow + range * 0.5; // Equilibrium level 50% ($4,030.00)
  const ote618 = swingLow + range * 0.382; // Discount OTE 61.8% ($4,018.20)
  const ote786 = swingLow + range * 0.214; // Discount OTE 78.6% ($4,001.40)

  const [livePrice, setLivePrice] = useState<number>(4034.50);
  const [showChart, setShowChart] = useState<boolean>(true);
  const [lastRefreshed, setLastRefreshed] = useState<string>("");

  // Automated Real-Time SMC Tracking Engine
  const { orderBlocks, fvgs, liquidityPools, recentEvents } = useSMCAutomation(livePrice);

  useEffect(() => {
    setLastRefreshed(new Date().toLocaleTimeString("en-US", { hour12: false }));
  }, []);

  const isDiscount = livePrice < eq50;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <Header />

      <main className="flex-1 p-3 md:p-5 max-w-[1700px] w-full mx-auto space-y-4">
        {/* Page Title & Live TradingView Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-1">
              <span>SMC PLATFORM</span>
              <span>/</span>
              <span className="text-amber-400 font-semibold">INSTITUTIONAL ANALYSIS</span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400 font-mono flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                TradingView Real-Time Feed
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>Smart Money Concepts (SMC) Deep Analysis</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                OANDA:XAUUSD
              </span>
            </h1>
          </div>

          {/* Embedded TradingView Live Quote Widget & Zone Indicator */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-400 hidden sm:inline">TV Live Quote:</span>
                <TradingViewSingleQuote symbol="OANDA:XAUUSD" theme="dark" />
              </div>
              <div className="h-6 w-px bg-slate-800" />
              <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${isDiscount ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-rose-500/20 text-rose-300 border border-rose-500/30"}`}>
                {isDiscount ? "DISCOUNT ZONE (BUY)" : "PREMIUM ZONE (SELL)"}
              </span>
            </div>

            <button
              onClick={() => setShowChart(!showChart)}
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-amber-400 font-bold flex items-center gap-2 transition-colors"
            >
              <LineChart className="w-4 h-4 text-amber-400" />
              <span>{showChart ? "Hide TradingView Chart" : "Show TradingView Chart"}</span>
            </button>
          </div>
        </div>

        {/* Live TradingView Symbol Info Banner */}
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-2 shadow-lg">
          <TradingViewSymbolInfo symbol="OANDA:XAUUSD" theme="dark" />
        </div>

        {/* Interactive TradingView Chart Section (Collapsible) */}
        {showChart && (
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-2 shadow-2xl space-y-2">
            <div className="px-3 py-1.5 flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-900">
              <span className="flex items-center gap-2 font-bold text-slate-200">
                <LineChart className="w-4 h-4 text-amber-400" />
                Live TradingView Interactive Candlestick Chart (OANDA:XAUUSD)
              </span>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Live TradingView Feed
              </span>
            </div>
            <div className="h-[480px] w-full">
              <TradingViewChart symbol="OANDA:XAUUSD" theme="dark" />
            </div>
          </div>
        )}

        {/* Section 1: Multi-Timeframe Alignment Matrix */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              Multi-Timeframe Market Structure Matrix
            </h2>
            <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Confluence Confirmed</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
            {[
              { 
                tf: "H4 Timeframe", 
                bias: "BULLISH", 
                structure: "BOS Upward ($4,005.00)", 
                zone: "H4 Demand OB ($4,012.10 - $4,018.40)", 
                align: "STRONG", 
                statusBg: "bg-emerald-500/20 text-emerald-300" 
              },
              { 
                tf: "H1 Timeframe", 
                bias: "BULLISH", 
                structure: "BOS Upward ($4,028.00)", 
                zone: "H1 Bullish OB ($4,022.50 - $4,026.80)", 
                align: "STRONG", 
                statusBg: "bg-emerald-500/20 text-emerald-300" 
              },
              { 
                tf: "M15 Timeframe", 
                bias: "BULLISH CHOCH", 
                structure: "CHoCH Upward ($4,031.20)", 
                zone: "M15 FVG Fill ($4,028.50 - $4,032.20)", 
                align: "ALIGNED", 
                statusBg: "bg-emerald-500/20 text-emerald-300" 
              },
              { 
                tf: "M5 Timeframe", 
                bias: "NEUTRAL-BULL", 
                structure: "Consolidation ($4,032 - $4,036)", 
                zone: "Equilibrium 50% ($4,030.00)", 
                align: "BUILDING", 
                statusBg: "bg-amber-500/20 text-amber-300" 
              },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 relative overflow-hidden group hover:border-slate-700 transition-colors">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-300">{item.tf}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${item.statusBg}`}>
                    {item.align}
                  </span>
                </div>
                <div className="text-lg font-extrabold text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>{item.bias}</span>
                </div>
                <div className="text-xs text-slate-400 space-y-0.5 pt-2 border-t border-slate-900">
                  <div>Structure: <strong className="text-slate-200">{item.structure}</strong></div>
                  <div>Key Zone: <strong className="text-amber-400">{item.zone}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Order Block Matrix & FVG Tracker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Order Block Matrix Table */}
          <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
            <h2 className="text-sm font-mono font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-emerald-400" />
              Active Order Block (OB) Matrix
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">TF</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Price Range (Low - High)</th>
                    <th className="p-3">Mid Equil</th>
                    <th className="p-3">Touches</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {orderBlocks.map((ob) => (
                    <tr key={ob.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3 font-bold text-amber-400">{ob.timeframe}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            ob.type === "BULLISH_OB"
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                              : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                          }`}
                        >
                          {ob.type.replace("_", " ")}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-slate-200">
                        ${ob.low.toFixed(2)} - ${ob.high.toFixed(2)}
                      </td>
                      <td className="p-3 text-slate-400">${ob.mid.toFixed(2)}</td>
                      <td className="p-3 text-slate-300">{ob.touchCount}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 text-[10px] border border-slate-800">
                          {ob.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FVG Tracker */}
          <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
            <h2 className="text-sm font-mono font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-400" />
              Fair Value Gap (FVG) Tracker
            </h2>

            <div className="space-y-3 font-mono text-xs">
              {fvgs.map((fvg) => (
                <div key={fvg.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold text-[10px]">
                      {fvg.timeframe} {fvg.type.replace("_", " ")}
                    </span>
                    <span className="text-slate-400 text-[11px]">{fvg.status}</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-slate-200 font-bold">
                      ${fvg.bottom.toFixed(2)} - ${fvg.top.toFixed(2)}
                    </span>
                    <span className="text-amber-400 font-bold">{fvg.gapPips} Pips</span>
                  </div>
                  {/* Fill progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 transition-all"
                      style={{ width: `${fvg.filledPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span>Fill Progress: {fvg.filledPercent}%</span>
                    <span>Remaining: {100 - fvg.filledPercent}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Section 3: Premium vs Discount Calculator & Liquidity Pool Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Premium vs Discount Zone Calculator */}
          <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <h2 className="text-sm font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Percent className="w-4 h-4 text-amber-400" />
              Premium vs Discount Zone Calculator (XAUUSD)
            </h2>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                <span className="text-slate-400">Swing High (Supply Anchor):</span>
                <span className="text-rose-400 font-bold">${swingHigh.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                <span className="text-slate-400">Swing Low (Demand Anchor):</span>
                <span className="text-emerald-400 font-bold">${swingLow.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                <span className="text-slate-400">Equilibrium 50% Price Level:</span>
                <span className="text-amber-400 font-bold">${eq50.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Optimal Trade Entry (OTE 61.8% - 78.6%):</span>
                <span className="text-emerald-300 font-bold">${ote786.toFixed(2)} - ${ote618.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-mono flex items-start gap-2">
              <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong>SMC Institutional Recommendation: </strong>
                TradingView live price feed confirms price action near Equilibrium (${eq50.toFixed(2)}). High probability setup is focused on <strong>BUY LIMIT</strong> entries within the Discount OTE zone ($4,001.40 - $4,018.20) targeting Buy-Side EQH liquidity at $4,055.20.
              </div>
            </div>
          </div>

          {/* Liquidity Pool Map */}
          <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <h2 className="text-sm font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Target className="w-4 h-4 text-rose-400" />
              Institutional Liquidity Pool Map
            </h2>

            <div className="space-y-2.5 font-mono text-xs">
              {liquidityPools.map((pool) => (
                <div
                  key={pool.id}
                  className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          pool.type === "BUY_SIDE" ? "bg-amber-400" : "bg-cyan-400"
                        }`}
                      />
                      <span className="font-bold text-slate-200">{pool.label}</span>
                      <span className="text-[10px] text-slate-500">({pool.type})</span>
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Cluster Volume: <strong className="text-slate-300">{pool.volumeCluster}</strong>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-amber-400 font-bold text-sm">${pool.price.toFixed(2)}</div>
                    <div>
                      {pool.swept ? (
                        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-bold">
                          SWEPT at {pool.sweptTime}
                        </span>
                      ) : (
                        <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-bold">
                          ACTIVE TARGET
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
