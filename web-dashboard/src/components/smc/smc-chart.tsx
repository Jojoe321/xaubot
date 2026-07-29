"use client";

import React, { useState, useMemo } from "react";
import { 
  MOCK_ORDER_BLOCKS, 
  MOCK_FVGS, 
  MOCK_LIQUIDITY_POOLS, 
  MOCK_STRUCTURE_MARKERS, 
  SMCOrderBlock, 
  SMCFairValueGap, 
  SMCLiquidityPool, 
  SMCStructureMarker 
} from "@/data/smc-signals-data";
import { Eye, EyeOff, Layers, Zap, Clock, RefreshCw } from "lucide-react";

interface SMCChartProps {
  initialTimeframe?: "M5" | "M15" | "H1" | "H4";
}

// Pseudo-random generator for 100% deterministic SSR/CSR hydration matching
function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Generate realistic XAUUSD candle data for visual rendering
function generateCandles(timeframe: string) {
  const tfSeed = timeframe === "M5" ? 5 : timeframe === "M15" ? 15 : timeframe === "H1" ? 60 : 240;
  const basePrice = 4030.0;
  const candles = [];
  let current = basePrice - 18.0;

  const count = 40;
  const fixedBaseTime = 1720000000000;
  for (let i = 0; i < count; i++) {
    const r1 = pseudoRandom(i * 10 + tfSeed);
    const r2 = pseudoRandom(i * 10 + tfSeed + 1);
    const r3 = pseudoRandom(i * 10 + tfSeed + 2);

    const change = (r1 - 0.47) * 3.5;
    const open = current;
    const close = open + change;
    const high = Math.max(open, close) + r2 * 2.2;
    const low = Math.min(open, close) - r3 * 2.2;
    current = close;

    const date = new Date(fixedBaseTime + i * 15 * 60 * 1000);
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");
    const timeStr = `${hours}:${minutes}`;

    candles.push({
      time: timeStr,
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low: +low.toFixed(2),
      close: +close.toFixed(2),
      isBullish: close >= open,
    });
  }
  return candles;
}

export function SMCChart({ initialTimeframe = "M15" }: SMCChartProps) {
  const [tf, setTf] = useState<"M5" | "M15" | "H1" | "H4">(initialTimeframe);
  const [showOBs, setShowOBs] = useState(true);
  const [showFVGs, setShowFVGs] = useState(true);
  const [showLiquidity, setShowLiquidity] = useState(true);
  const [showStructure, setShowStructure] = useState(true);
  const [hoveredInfo, setHoveredInfo] = useState<string | null>(null);

  const candles = useMemo(() => generateCandles(tf), [tf]);

  // Price range math for chart rendering
  const minPrice = Math.min(...candles.map((c) => c.low)) - 4;
  const maxPrice = Math.max(...candles.map((c) => c.high)) + 4;
  const priceRange = maxPrice - minPrice || 1;

  const height = 480;
  const width = 850;
  const paddingRight = 70;
  const paddingBottom = 30;
  const chartWidth = width - paddingRight;
  const chartHeight = height - paddingBottom;

  const candleWidth = chartWidth / candles.length;

  const getY = (p: number) => {
    return chartHeight - ((p - minPrice) / priceRange) * chartHeight;
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
      {/* Chart Control Header */}
      <div className="p-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        {/* Timeframe Selectors */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {(["M5", "M15", "H1", "H4"] as const).map((item) => (
            <button
              key={item}
              onClick={() => setTf(item)}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                tf === item
                  ? "bg-amber-500 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* SMC Overlay Toggles */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowOBs(!showOBs)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              showOBs
                ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                : "bg-slate-950 border-slate-800 text-slate-500"
            }`}
          >
            {showOBs ? <Eye className="w-3.5 h-3.5 text-emerald-400" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Order Blocks (OB)</span>
          </button>

          <button
            onClick={() => setShowFVGs(!showFVGs)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              showFVGs
                ? "bg-indigo-500/15 border-indigo-500/40 text-indigo-300"
                : "bg-slate-950 border-slate-800 text-slate-500"
            }`}
          >
            {showFVGs ? <Eye className="w-3.5 h-3.5 text-indigo-400" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Fair Value Gaps (FVG)</span>
          </button>

          <button
            onClick={() => setShowLiquidity(!showLiquidity)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              showLiquidity
                ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                : "bg-slate-950 border-slate-800 text-slate-500"
            }`}
          >
            {showLiquidity ? <Eye className="w-3.5 h-3.5 text-amber-400" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Liquidity Pools</span>
          </button>

          <button
            onClick={() => setShowStructure(!showStructure)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              showStructure
                ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-300"
                : "bg-slate-950 border-slate-800 text-slate-500"
            }`}
          >
            {showStructure ? <Eye className="w-3.5 h-3.5 text-cyan-400" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>BOS / CHoCH</span>
          </button>
        </div>
      </div>

      {/* Hover Info Tooltip Bar */}
      <div className="px-4 py-1.5 bg-slate-950/80 border-b border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between min-h-[30px]">
        <div>
          {hoveredInfo ? (
            <span className="text-amber-300 font-semibold">{hoveredInfo}</span>
          ) : (
            <span>Hover over chart elements to inspect SMC levels</span>
          )}
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-emerald-400" /> Bullish OB</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-rose-400" /> Bearish OB</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-indigo-400" /> FVG Gap</span>
        </div>
      </div>

      {/* SVG Interactive Chart Area */}
      <div className="relative flex-1 bg-slate-950 w-full overflow-hidden flex items-center justify-center p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full select-none"
        >
          {/* Background Price Grid Lines */}
          {[0.2, 0.4, 0.6, 0.8].map((ratio, i) => {
            const p = minPrice + ratio * priceRange;
            const y = getY(p);
            return (
              <g key={i}>
                <line
                  x1={0}
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="#1e293b"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <text
                  x={chartWidth + 8}
                  y={y + 4}
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  ${p.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Render Fair Value Gaps (FVGs) */}
          {showFVGs &&
            MOCK_FVGS.map((fvg) => {
              const yTop = getY(fvg.top);
              const yBottom = getY(fvg.bottom);
              const boxHeight = Math.max(yBottom - yTop, 6);
              return (
                <g
                  key={fvg.id}
                  onMouseEnter={() =>
                    setHoveredInfo(
                      `${fvg.timeframe} ${fvg.type}: $${fvg.bottom.toFixed(2)} - $${fvg.top.toFixed(2)} (${fvg.gapPips} pips)`
                    )
                  }
                  onMouseLeave={() => setHoveredInfo(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={chartWidth * 0.3}
                    y={yTop}
                    width={chartWidth * 0.6}
                    height={boxHeight}
                    fill="rgba(99, 102, 241, 0.15)"
                    stroke="rgba(99, 102, 241, 0.5)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                    rx="2"
                  />
                  <text
                    x={chartWidth * 0.32}
                    y={yTop + 14}
                    fill="#818cf8"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {fvg.timeframe} FVG ({fvg.gapPips} Pips)
                  </text>
                </g>
              );
            })}

          {/* Render Order Blocks (OBs) */}
          {showOBs &&
            MOCK_ORDER_BLOCKS.map((ob) => {
              const yHigh = getY(ob.high);
              const yLow = getY(ob.low);
              const boxHeight = Math.max(yLow - yHigh, 8);
              const isBull = ob.type === "BULLISH_OB";
              return (
                <g
                  key={ob.id}
                  onMouseEnter={() =>
                    setHoveredInfo(
                      `${ob.timeframe} ${ob.type}: $${ob.low.toFixed(2)} - $${ob.high.toFixed(2)} | Status: ${ob.status}`
                    )
                  }
                  onMouseLeave={() => setHoveredInfo(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={chartWidth * 0.15}
                    y={yHigh}
                    width={chartWidth * 0.8}
                    height={boxHeight}
                    fill={isBull ? "rgba(16, 185, 129, 0.18)" : "rgba(244, 63, 94, 0.18)"}
                    stroke={isBull ? "rgba(16, 185, 129, 0.7)" : "rgba(244, 63, 94, 0.7)"}
                    strokeWidth="1.2"
                    rx="3"
                  />
                  <text
                    x={chartWidth * 0.17}
                    y={yHigh + 12}
                    fill={isBull ? "#34d399" : "#fb7185"}
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {ob.timeframe} {isBull ? "BULLISH OB" : "BEARISH OB"} [${ob.low.toFixed(1)} - ${ob.high.toFixed(1)}]
                  </text>
                </g>
              );
            })}

          {/* Render Structure Markers (BOS / CHoCH) */}
          {showStructure &&
            MOCK_STRUCTURE_MARKERS.map((marker) => {
              const y = getY(marker.price);
              return (
                <g
                  key={marker.id}
                  onMouseEnter={() =>
                    setHoveredInfo(
                      `${marker.timeframe} ${marker.type} (${marker.direction}) at $${marker.price.toFixed(2)}`
                    )
                  }
                  onMouseLeave={() => setHoveredInfo(null)}
                  className="cursor-pointer"
                >
                  <line
                    x1={chartWidth * 0.2}
                    y1={y}
                    x2={chartWidth * 0.95}
                    y2={y}
                    stroke="#22d3ee"
                    strokeWidth="1.5"
                    strokeDasharray="6 3"
                  />
                  <rect
                    x={chartWidth * 0.85}
                    y={y - 9}
                    width="60"
                    height="18"
                    fill="#083344"
                    stroke="#22d3ee"
                    strokeWidth="1"
                    rx="4"
                  />
                  <text
                    x={chartWidth * 0.88}
                    y={y + 3}
                    fill="#67e8f9"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {marker.type}
                  </text>
                </g>
              );
            })}

          {/* Render Liquidity Pools */}
          {showLiquidity &&
            MOCK_LIQUIDITY_POOLS.map((liq) => {
              const y = getY(liq.price);
              return (
                <g
                  key={liq.id}
                  onMouseEnter={() =>
                    setHoveredInfo(
                      `Liquidity Pool (${liq.label}): $${liq.price.toFixed(2)} | Swept: ${liq.swept ? "YES" : "NO"}`
                    )
                  }
                  onMouseLeave={() => setHoveredInfo(null)}
                  className="cursor-pointer"
                >
                  <line
                    x1={0}
                    y1={y}
                    x2={chartWidth}
                    y2={y}
                    stroke="#f59e0b"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx={chartWidth * 0.5}
                    cy={y}
                    r="4"
                    fill={liq.swept ? "#10b981" : "#f59e0b"}
                  />
                  <text
                    x={chartWidth * 0.52}
                    y={y - 4}
                    fill="#fbbf24"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {liq.label} (${liq.price.toFixed(1)})
                  </text>
                </g>
              );
            })}

          {/* Render Candlesticks */}
          {candles.map((c, index) => {
            const x = index * candleWidth + candleWidth / 2;
            const yOpen = getY(c.open);
            const yClose = getY(c.close);
            const yHigh = getY(c.high);
            const yLow = getY(c.low);
            const isBull = c.isBullish;
            const color = isBull ? "#10b981" : "#f43f5e";
            const bodyTop = Math.min(yOpen, yClose);
            const bodyHeight = Math.max(Math.abs(yClose - yOpen), 2);

            return (
              <g
                key={index}
                onMouseEnter={() =>
                  setHoveredInfo(
                    `Candle ${c.time} UTC | O: $${c.open} | H: $${c.high} | L: $${c.low} | C: $${c.close}`
                  )
                }
                onMouseLeave={() => setHoveredInfo(null)}
                className="cursor-pointer"
              >
                {/* Wick */}
                <line
                  x1={x}
                  y1={yHigh}
                  x2={x}
                  y2={yLow}
                  stroke={color}
                  strokeWidth="1"
                />
                {/* Body */}
                <rect
                  x={x - (candleWidth * 0.7) / 2}
                  y={bodyTop}
                  width={candleWidth * 0.7}
                  height={bodyHeight}
                  fill={color}
                  rx="1"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Chart Footer Ticker */}
      <div className="p-2.5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>XAUUSD Live Feed: <strong>$4,034.50</strong></span>
        </div>
        <div>
          <span>Timeframe: <strong>{tf}</strong> • Smart Money Overlays Active</span>
        </div>
      </div>
    </div>
  );
}
