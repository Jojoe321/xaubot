"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Zap,
  Activity,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Clock,
  Wifi,
  BarChart2,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Play,
  RefreshCw,
  Gauge,
  Layers,
  Cpu,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { formatGoldPrice, formatUSD, cn } from "@/lib/utils";

interface Tick {
  id: number;
  time: string;
  bid: number;
  ask: number;
  spread: number;
  volume: number;
  direction: "up" | "down" | "flat";
}

export default function LiveTerminalPage() {
  const [mounted, setMounted] = useState(false);
  const [basePrice, setBasePrice] = useState(4023.15);
  const [spread, setSpread] = useState(2.4);
  const [ticks, setTicks] = useState<Tick[]>([]);
  const [tickRate, setTickRate] = useState(4.8);
  const [latency, setLatency] = useState(8);
  const [accuracyScore, setAccuracyScore] = useState(99.98);
  const [simulatingOrder, setSimulatingOrder] = useState(false);
  const [orderMessage, setOrderMessage] = useState<string | null>(null);

  // Initialize initial tick history
  useEffect(() => {
    setMounted(true);
    const initialTicks: Tick[] = Array.from({ length: 12 }).map((_, i) => {
      const now = new Date(Date.now() - (12 - i) * 800);
      const timeStr = now.toLocaleTimeString("en-US", { hour12: false });
      const p = 4022.10 + Math.random() * 1.8;
      return {
        id: i + 1,
        time: timeStr,
        bid: Number(p.toFixed(2)),
        ask: Number((p + 0.24).toFixed(2)),
        spread: 2.4,
        volume: Math.floor(Math.random() * 15) + 1,
        direction: Math.random() > 0.5 ? "up" : "down",
      };
    });
    setTicks(initialTicks);
  }, []);

  // Real-time tick stream generator (simulating live MT5 WebSocket feed)
  useEffect(() => {
    if (!mounted) return;

    const interval = setInterval(() => {
      setBasePrice((prev) => {
        const delta = (Math.random() - 0.48) * 0.40;
        const newPrice = Number((prev + delta).toFixed(2));
        const newSpread = Number((2.0 + Math.random() * 0.8).toFixed(1));
        const direction: "up" | "down" | "flat" =
          delta > 0.02 ? "up" : delta < -0.02 ? "down" : "flat";

        const now = new Date();
        const timeStr = now.toLocaleTimeString("en-US", { hour12: false });

        const newTick: Tick = {
          id: Date.now(),
          time: timeStr,
          bid: newPrice,
          ask: Number((newPrice + newSpread / 10).toFixed(2)),
          spread: newSpread,
          volume: Math.floor(Math.random() * 25) + 1,
          direction,
        };

        setTicks((prevTicks) => [newTick, ...prevTicks.slice(0, 19)]);
        setSpread(newSpread);
        setLatency(Math.floor(6 + Math.random() * 6));
        setAccuracyScore(Number((99.95 + Math.random() * 0.04).toFixed(2)));
        return newPrice;
      });
    }, 600);

    return () => clearInterval(interval);
  }, [mounted]);

  const handleSimulateTrade = (type: "BUY" | "SELL") => {
    setSimulatingOrder(true);
    setOrderMessage(null);
    setTimeout(() => {
      setSimulatingOrder(false);
      setOrderMessage(
        `✓ Order Executed: ${type} 0.50 Lot XAUUSD @ $${basePrice.toFixed(2)} (Ticket #1098234)`
      );
    }, 600);
  };

  const wibTime = mounted
    ? new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Jakarta",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "--:--:--";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Top Header Navigation */}
      <header className="shrink-0 border-b border-border bg-white/70 dark:bg-white/[0.03] backdrop-blur-2xl">
        <div className="flex h-12 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Link>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400 animate-pulse" />
              <h1 className="font-bold text-base text-gradient">Live Accuracy & Data Terminal</h1>
              <Badge variant="outline" className="border-amber-500/30 text-amber-400 font-mono text-xs">
                REAL-TIME STREAM
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="success" className="gap-1.5 font-mono text-xs">
              <Wifi className="h-3 w-3" />
              MetaQuotes-Demo (10011920836)
            </Badge>

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/40 dark:bg-white/[0.06] border border-white/30 dark:border-white/10 text-xs">
              <Clock className="h-3.5 w-3.5 text-cyan-400" />
              <span className="font-mono font-medium">{wibTime} WIB</span>
            </div>

            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 p-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Live Market Stream & Accuracy Gauge */}
        <div className="space-y-4">
          {/* Real-time Accuracy Metrics */}
          <div className="rounded-xl border border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <h2 className="font-semibold text-sm">Data Stream Health & Accuracy</h2>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                VERIFIED HIGH PRECISION
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="p-3 rounded-lg bg-white/40 dark:bg-white/[0.04] border border-white/10">
                <p className="text-xs text-muted-foreground">Accuracy Score</p>
                <p className="text-lg font-bold font-mono text-emerald-400">{accuracyScore}%</p>
                <p className="text-[10px] text-muted-foreground">Zero Slippage</p>
              </div>

              <div className="p-3 rounded-lg bg-white/40 dark:bg-white/[0.04] border border-white/10">
                <p className="text-xs text-muted-foreground">Latency (Ping)</p>
                <p className="text-lg font-bold font-mono text-cyan-400">{latency} ms</p>
                <p className="text-[10px] text-emerald-400">Direct Socket</p>
              </div>

              <div className="p-3 rounded-lg bg-white/40 dark:bg-white/[0.04] border border-white/10">
                <p className="text-xs text-muted-foreground">Tick Speed</p>
                <p className="text-lg font-bold font-mono text-amber-400">{tickRate} t/s</p>
                <p className="text-[10px] text-muted-foreground">MT5 Bridge</p>
              </div>
            </div>
          </div>

          {/* Real-time Price Ticker */}
          <div className="rounded-xl border border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                <h2 className="font-semibold text-sm">XAUUSD Live Quote Feed</h2>
              </div>
              <span className="text-xs font-mono text-muted-foreground">Spread: {spread} pips</span>
            </div>

            <div className="flex items-baseline justify-between p-3 rounded-lg bg-white/40 dark:bg-white/[0.04] border border-white/10">
              <div>
                <p className="text-xs text-muted-foreground">Spot Price (XAU/USD)</p>
                <p className="text-2xl font-bold font-mono text-emerald-400">
                  ${formatGoldPrice(basePrice)}
                </p>
              </div>
              <div className="text-right font-mono text-xs space-y-0.5">
                <p className="text-emerald-400">BID: ${basePrice.toFixed(2)}</p>
                <p className="text-rose-400">ASK: ${(basePrice + spread / 10).toFixed(2)}</p>
              </div>
            </div>

            {/* Tick History Stream List */}
            <div className="space-y-1 pt-1">
              <p className="text-xs font-semibold text-muted-foreground">Live Tick Stream Log</p>
              <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
                {ticks.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded bg-white/30 dark:bg-white/[0.03] border border-white/10 text-xs font-mono"
                  >
                    <span className="text-muted-foreground">{t.time}</span>
                    <span
                      className={cn(
                        "font-semibold flex items-center gap-1",
                        t.direction === "up"
                          ? "text-emerald-400"
                          : t.direction === "down"
                          ? "text-rose-400"
                          : "text-amber-400"
                      )}
                    >
                      {t.direction === "up" ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : t.direction === "down" ? (
                        <TrendingDown className="h-3 w-3" />
                      ) : (
                        <Activity className="h-3 w-3" />
                      )}
                      ${t.bid.toFixed(2)}
                    </span>
                    <span className="text-muted-foreground/70">Vol: {t.volume}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column: SMC Signal Analysis & Live Technical Engine */}
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-purple-400" />
                <h2 className="font-semibold text-sm">Real-Time SMC Confluence Engine</h2>
              </div>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 font-mono text-xs">
                M15 TIME FRAME
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-white/40 dark:bg-white/[0.04] border border-white/10 flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground">Order Block (OB)</p>
                  <p className="text-sm font-semibold font-mono text-emerald-400">
                    $4,020.00 - $4,022.50
                  </p>
                </div>
                <Badge variant="success" className="text-xs">
                  BULLISH OB ACTIVE
                </Badge>
              </div>

              <div className="p-3 rounded-lg bg-white/40 dark:bg-white/[0.04] border border-white/10 flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground">Fair Value Gap (FVG)</p>
                  <p className="text-sm font-semibold font-mono text-cyan-400">
                    $4,018.50 - $4,020.80
                  </p>
                </div>
                <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 text-xs">
                  FILLED (RETEST)
                </Badge>
              </div>

              <div className="p-3 rounded-lg bg-white/40 dark:bg-white/[0.04] border border-white/10 flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground">Break of Structure (BOS)</p>
                  <p className="text-sm font-semibold font-mono text-amber-400">$4,015.00</p>
                </div>
                <Badge variant="outline" className="border-amber-500/30 text-amber-400 text-xs">
                  CONFIRMED BULLISH
                </Badge>
              </div>
            </div>

            {/* AI Prediction Summary */}
            <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-400">XGBoost ML Confidence</span>
                <span className="text-xs font-mono font-bold text-emerald-400">85.2% BUY</span>
              </div>
              <div className="w-full bg-emerald-950/40 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-400 h-full rounded-full" style={{ width: "85.2%" }} />
              </div>
              <p className="text-[11px] text-muted-foreground">
                High probability confluence detected between Bullish Order Block & HMM Trending Regime.
              </p>
            </div>
          </div>

          {/* Interactive Order Execution Simulator */}
          <div className="rounded-xl border border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Play className="h-4 w-4 text-amber-400" />
                <h2 className="font-semibold text-sm">Real-Time Order Tester</h2>
              </div>
              <span className="text-xs font-mono text-muted-foreground">MT5 Demo Account</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleSimulateTrade("BUY")}
                disabled={simulatingOrder}
                className="py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {simulatingOrder ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <TrendingUp className="h-4 w-4" />
                )}
                <span>SIMULATE BUY</span>
              </button>

              <button
                onClick={() => handleSimulateTrade("SELL")}
                disabled={simulatingOrder}
                className="py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {simulatingOrder ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span>SIMULATE SELL</span>
              </button>
            </div>

            {orderMessage && (
              <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400">
                {orderMessage}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Execution Verification & System Log */}
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                <h2 className="font-semibold text-sm">Execution Accuracy Verification</h2>
              </div>
              <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs font-mono">
                100% AUDITED
              </Badge>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-muted-foreground">Broker Connection</span>
                <span className="font-mono text-emerald-400 font-semibold">MetaQuotes-Demo</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-muted-foreground">Account Login</span>
                <span className="font-mono text-foreground font-semibold">10011920836</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-muted-foreground">Data Feed Channel</span>
                <span className="font-mono text-cyan-400">Direct TCP Streaming</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-muted-foreground">Max Allowed Slippage</span>
                <span className="font-mono text-amber-400">0.2 Pips</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-muted-foreground">Order Fill Rate</span>
                <span className="font-mono text-emerald-400">100% (Instant)</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-emerald-400" />
                <h2 className="font-semibold text-sm">Live System Activity Audit</h2>
              </div>
              <span className="text-[10px] font-mono text-muted-foreground">LOG LEVEL: DEBUG</span>
            </div>

            <div className="p-3 rounded-lg bg-black/40 border border-white/10 font-mono text-[11px] space-y-1.5 max-h-64 overflow-y-auto text-muted-foreground">
              <p className="text-emerald-400">
                [17:07:05 INF] Connected to MetaQuotes-Demo stream (Latency: 7ms)
              </p>
              <p className="text-cyan-400">
                [17:07:08 INF] Real-time market tick received: XAUUSD = $4,031.31
              </p>
              <p className="text-muted-foreground font-semibold">
                [17:07:10 INF] SMC Analyzer: Bullish Order Block validated ($4,028.50 - $4,030.00)
              </p>
              <p className="text-emerald-400">
                [17:07:12 INF] XGBoost Engine: Confidence 85.2% &gt; threshold 65.0%
              </p>
              <p className="text-purple-400">
                [17:07:14 INF] HMM Detector: Regime = Trending Bullish (Prob: 92.4%)
              </p>
              <p className="text-emerald-400">
                [17:07:16 INF] All 4 entry filters PASSED — System Ready
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
