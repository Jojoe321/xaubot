"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/header";
import { MOCK_SIGNAL_HISTORY, SMCSignal } from "@/data/smc-signals-data";
import { 
  History, 
  Download, 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck, 
  Calendar, 
  Award, 
  Zap 
} from "lucide-react";
import Link from "next/link";

export default function SignalHistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [tfFilter, setTfFilter] = useState("ALL");

  const filteredHistory = MOCK_SIGNAL_HISTORY.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reasoning.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || item.status.includes(statusFilter);

    const matchesTf = tfFilter === "ALL" || item.timeframe === tfFilter;

    return matchesSearch && matchesStatus && matchesTf;
  });

  // Calculate statistics
  const totalTrades = MOCK_SIGNAL_HISTORY.length;
  const winningTrades = MOCK_SIGNAL_HISTORY.filter((t) => t.status.includes("TP")).length;
  const winRate = ((winningTrades / totalTrades) * 100).toFixed(1);
  const totalPips = MOCK_SIGNAL_HISTORY.reduce((acc, curr) => acc + (curr.pipsResult || 0), 0);

  // CSV Export functionality
  const handleExportCSV = () => {
    const headers = ["Signal ID", "Type", "Timeframe", "Entry Target", "Stop Loss", "TP1", "TP2", "Status", "Pips Result", "Created At"];
    const rows = filteredHistory.map((s) => [
      s.id,
      s.type,
      s.timeframe,
      s.entryZone.target,
      s.stopLoss,
      s.takeProfit1,
      s.takeProfit2,
      s.status,
      s.pipsResult || 0,
      s.createdAt,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `smc_xauusd_signals_history_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans">
      <Header />

      <main className="flex-1 p-3 md:p-5 max-w-[1700px] w-full mx-auto space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-1">
              <span>SMC PLATFORM</span>
              <span>/</span>
              <span className="text-amber-400 font-semibold">SIGNAL HISTORY</span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>Institutional Signal History Log</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                XAUUSD
              </span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md shadow-amber-500/20 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV History</span>
            </button>
          </div>
        </div>

        {/* Aggregate Performance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">WIN RATE ACCURACY</div>
            <div className="text-2xl font-extrabold text-emerald-400">{winRate}%</div>
            <div className="text-[10px] text-slate-500">{winningTrades} Wins / {totalTrades - winningTrades} Losses</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">TOTAL PIPS CAPTURED</div>
            <div className="text-2xl font-extrabold text-amber-400">+{totalPips} Pips</div>
            <div className="text-[10px] text-slate-500">Net Profit across recorded signals</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">AVERAGE RISK:REWARD</div>
            <div className="text-2xl font-extrabold text-slate-200">1:3.4 RR</div>
            <div className="text-[10px] text-slate-500">Institutional setup standard</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">MAX CONSECUTIVE WINS</div>
            <div className="text-2xl font-extrabold text-indigo-400">6 Trades</div>
            <div className="text-[10px] text-slate-500">Zero drawdown period</div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search signal ID, reasoning..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg py-2 pl-9 pr-3 text-xs text-slate-200 outline-none"
            />
          </div>

          {/* Outcome Filter */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Outcome:</span>
            {["ALL", "TP", "SL"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  statusFilter === s
                    ? "bg-amber-500 text-slate-950"
                    : "bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Timeframe Filter */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400">TF:</span>
            {["ALL", "M15", "H1"].map((t) => (
              <button
                key={t}
                onClick={() => setTfFilter(t)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  tfFilter === t
                    ? "bg-amber-500 text-slate-950"
                    : "bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* History Log Table */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3">Signal ID</th>
                <th className="p-3">Type</th>
                <th className="p-3">TF</th>
                <th className="p-3">Target Entry</th>
                <th className="p-3">Stop Loss</th>
                <th className="p-3">Take Profit (1 / 2)</th>
                <th className="p-3">Confluences</th>
                <th className="p-3">Outcome Status</th>
                <th className="p-3 text-right">Pip Gain/Loss</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredHistory.map((sig) => (
                <tr key={sig.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3 font-bold text-slate-200">#{sig.id}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        sig.type.includes("BUY")
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                      }`}
                    >
                      {sig.type}
                    </span>
                  </td>
                  <td className="p-3 text-amber-400 font-bold">{sig.timeframe}</td>
                  <td className="p-3 font-bold text-slate-200">${sig.entryZone.target.toFixed(2)}</td>
                  <td className="p-3 text-rose-400">${sig.stopLoss.toFixed(2)}</td>
                  <td className="p-3 text-emerald-300">
                    ${sig.takeProfit1.toFixed(2)} / ${sig.takeProfit2.toFixed(2)}
                  </td>
                  <td className="p-3 text-slate-400">
                    <span className="text-emerald-400 font-bold">5/5 Passed</span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                        sig.status.includes("TP")
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                      }`}
                    >
                      {sig.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="p-3 text-right font-bold">
                    <span className={sig.pipsResult && sig.pipsResult > 0 ? "text-emerald-400 text-sm" : "text-rose-400 text-sm"}>
                      {sig.pipsResult && sig.pipsResult > 0 ? `+${sig.pipsResult}` : sig.pipsResult} pips
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
