"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/header";
import { MOCK_NOTIFICATIONS, SMCNotification } from "@/data/smc-signals-data";
import { 
  Bell, 
  Volume2, 
  VolumeX, 
  Check, 
  Trash2, 
  Zap, 
  ShieldCheck, 
  AlertTriangle, 
  Info, 
  Filter 
} from "lucide-react";
import Link from "next/link";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<SMCNotification[]>(MOCK_NOTIFICATIONS);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [filterPriority, setFilterPriority] = useState<string>("ALL");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifs = notifications.filter((n) => {
    if (filterPriority === "HIGH") return n.priority === "HIGH";
    if (filterPriority === "MEDIUM") return n.priority === "MEDIUM";
    if (filterPriority === "INFO") return n.priority === "INFO";
    return true;
  });

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const getIcon = (type: SMCNotification["type"]) => {
    switch (type) {
      case "SIGNAL_ISSUED":
        return <Zap className="w-5 h-5 text-amber-400 shrink-0" />;
      case "TP_HIT":
        return <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />;
      case "SL_HIT":
        return <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />;
      case "LIQUIDITY_SWEPT":
        return <Zap className="w-5 h-5 text-cyan-400 shrink-0" />;
      case "BOS_CHOCH":
        return <Info className="w-5 h-5 text-indigo-400 shrink-0" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans">
      <Header />

      <main className="flex-1 p-3 md:p-5 max-w-[1400px] w-full mx-auto space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-1">
              <span>SMC PLATFORM</span>
              <span>/</span>
              <span className="text-amber-400 font-semibold">NOTIFICATIONS</span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>Live Institutional Alerts Log</span>
              {unreadCount > 0 && (
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-extrabold">
                  {unreadCount} UNREAD
                </span>
              )}
            </h1>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              className={`px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                audioEnabled
                  ? "bg-amber-500/20 border-amber-500/30 text-amber-300 font-bold"
                  : "bg-slate-900 border-slate-800 text-slate-400"
              }`}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
              <span>Audio Chime: {audioEnabled ? "ON" : "OFF"}</span>
            </button>
          </div>
        </div>

        {/* Action Controls Bar */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Filter Priority:</span>
            {["ALL", "HIGH", "MEDIUM", "INFO"].map((p) => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  filterPriority === p
                    ? "bg-amber-500 text-slate-950"
                    : "bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={markAllRead}
              disabled={unreadCount === 0}
              className="text-amber-400 hover:text-amber-300 disabled:opacity-40 flex items-center gap-1"
            >
              <Check className="w-4 h-4" /> Mark all read
            </button>
            <button
              onClick={clearAll}
              disabled={notifications.length === 0}
              className="text-rose-400 hover:text-rose-300 disabled:opacity-40 flex items-center gap-1"
            >
              <Trash2 className="w-4 h-4" /> Clear all
            </button>
          </div>
        </div>

        {/* Notifications Feed */}
        <div className="space-y-3">
          {filteredNotifs.length === 0 ? (
            <div className="p-12 text-center text-slate-500 font-mono text-xs bg-slate-900/40 rounded-2xl border border-slate-800">
              No notifications matching current filter criteria.
            </div>
          ) : (
            filteredNotifs.map((n) => (
              <div
                key={n.id}
                onClick={() => toggleRead(n.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                  !n.read
                    ? "bg-slate-900 border-amber-500/40 shadow-lg shadow-amber-500/5"
                    : "bg-slate-900/40 border-slate-800/80 opacity-75"
                }`}
              >
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  {getIcon(n.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                      <span>{n.title}</span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.2 rounded ${
                          n.priority === "HIGH"
                            ? "bg-rose-500/20 text-rose-300"
                            : n.priority === "MEDIUM"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {n.priority}
                      </span>
                    </h3>

                    <span className="text-xs text-slate-500 font-mono">{n.timestamp}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{n.message}</p>

                  {n.signalId && (
                    <div className="mt-2 pt-2 border-t border-slate-800/60 font-mono text-xs">
                      <Link
                        href="/signals"
                        className="text-amber-400 hover:text-amber-300 font-bold hover:underline"
                      >
                        View Associated Signal (#{n.signalId}) →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
