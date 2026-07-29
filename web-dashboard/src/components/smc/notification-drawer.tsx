"use client";

import React, { useState } from "react";
import { Bell, Check, Trash2, Zap, AlertTriangle, ShieldCheck, Info, Volume2, VolumeX, X } from "lucide-react";
import { MOCK_NOTIFICATIONS, SMCNotification } from "@/data/smc-signals-data";
import Link from "next/link";

export function NotificationDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<SMCNotification[]>(MOCK_NOTIFICATIONS);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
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

  const getNotificationIcon = (type: SMCNotification["type"]) => {
    switch (type) {
      case "SIGNAL_ISSUED":
        return <Zap className="w-4 h-4 text-amber-400 shrink-0" />;
      case "TP_HIT":
        return <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />;
      case "SL_HIT":
        return <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />;
      case "LIQUIDITY_SWEPT":
        return <Zap className="w-4 h-4 text-cyan-400 shrink-0" />;
      case "BOS_CHOCH":
        return <Info className="w-4 h-4 text-indigo-400 shrink-0" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-slate-700/50 transition-all text-xs font-medium text-slate-300 hover:text-white"
        title="Institutional Notifications"
      >
        <Bell className="w-3.5 h-3.5 text-amber-400" />
        <span className="hidden sm:inline">Alerts</span>
        {unreadCount > 0 && (
          <span className="flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px]">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer / Popover */}
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden text-slate-100 flex flex-col max-h-[500px]">
            {/* Header */}
            <div className="p-3 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Live Notifications
                </h3>
                {unreadCount > 0 && (
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono font-bold">
                    {unreadCount} new
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setAudioEnabled(!audioEnabled)}
                  className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-amber-400 transition-colors"
                  title={audioEnabled ? "Mute audio alerts" : "Enable audio alerts"}
                >
                  {audioEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="px-3 py-1.5 bg-slate-950/40 border-b border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <button
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="hover:text-amber-400 disabled:opacity-40 transition-colors flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Mark all read
              </button>
              <button
                onClick={clearAll}
                disabled={notifications.length === 0}
                className="hover:text-rose-400 disabled:opacity-40 transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" /> Clear feed
              </button>
            </div>

            {/* Notification Stream */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/50">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs font-mono">
                  No notifications in stream.
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => toggleRead(item.id)}
                    className={`p-3 transition-colors cursor-pointer flex items-start gap-2.5 ${
                      !item.read
                        ? "bg-amber-500/5 hover:bg-amber-500/10 border-l-2 border-amber-500"
                        : "hover:bg-slate-800/40 opacity-80"
                    }`}
                  >
                    {getNotificationIcon(item.type)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="text-xs font-semibold text-slate-200 truncate">
                          {item.title}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono shrink-0">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-snug line-clamp-2">
                        {item.message}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-2 border-t border-slate-800 bg-slate-950/80 text-center text-[11px]">
              <Link
                href="/notifications"
                onClick={() => setIsOpen(false)}
                className="text-amber-400 hover:text-amber-300 font-medium font-mono hover:underline"
              >
                View Full Alert Log →
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
