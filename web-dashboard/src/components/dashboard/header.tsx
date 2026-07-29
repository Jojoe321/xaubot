"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { 
  TrendingUp, 
  LineChart, 
  Layers, 
  Zap, 
  History, 
  Bell, 
  Clock, 
  User as UserIcon, 
  LogOut, 
  ShieldCheck,
  PanelLeft,
  X,
  ChevronRight,
  FlaskConical,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { NotificationDrawer } from "@/components/smc/notification-drawer";
import { usePathname } from "next/navigation";

interface HeaderProps {
  connected?: boolean;
  lastUpdate?: string;
  dataAge?: number;
}

const navLinks = [
  { href: "/", icon: TrendingUp, label: "Dashboard", desc: "Real-time XAUUSD Overview" },
  { href: "/chart", icon: LineChart, label: "Live Chart", desc: "SMC Interactive Candlestick" },
  { href: "/smc-analysis", icon: Layers, label: "SMC Analysis", desc: "Institutional Levels & Matrix" },
  { href: "/signals", icon: Zap, label: "Signals", desc: "Live Active Setup Stream" },
  { href: "/signals/history", icon: History, label: "Signal History", desc: "Past Performance & Export" },
  { href: "/notifications", icon: Bell, label: "Notifications", desc: "Real-time Institutional Alerts" },
  { href: "/trades", icon: Activity, label: "Trade History", desc: "Audit Log & Equity Curve" },
  { href: "/backtests", icon: FlaskConical, label: "Backtest Viewer", desc: "Strategy Performance Engine" },
];

export function Header({ connected = true, lastUpdate = "", dataAge = 1.2 }: HeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const navTimerRef = useRef<NodeJS.Timeout | null>(null);

  const pathname = usePathname();
  const { user, logout } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  const timeString = mounted
    ? new Date().toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "--:--:--";

  const handleMouseEnter = () => {
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    navTimerRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 250);
  };

  const showNav = isNavOpen || isHovered;

  return (
    <>
      <header className="shrink-0 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl z-30 sticky top-0 font-sans">
        <div className="flex h-12 items-center justify-between px-3 md:px-4">
          
          {/* Left Side: Menu Icon Trigger + Brand Logo */}
          <div className="flex items-center gap-3">
            {/* Sliding Nav Trigger Icon Button (Left) */}
            <div
              onMouseEnter={handleMouseEnter}
              className="relative"
            >
              <button
                onClick={() => setIsNavOpen(!isNavOpen)}
                className={cn(
                  "p-1.5 rounded-lg border transition-all flex items-center justify-center gap-1 text-xs font-mono group",
                  showNav
                    ? "bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700"
                )}
                title="Navigation Menu (Hover or Click to Slide)"
              >
                <PanelLeft className={cn("h-4 w-4 transition-transform", showNav ? "text-amber-400 rotate-180" : "text-amber-400")} />
                <span className="hidden sm:inline text-[11px] font-bold text-amber-400/90">MENU</span>
              </button>
            </div>

            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 to-amber-300 p-0.5 shadow-md shadow-amber-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-amber-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                  SMC INTELLIGENCE
                </span>
                <span className="text-[10px] text-amber-400/80 font-mono font-semibold -mt-1">
                  XAUUSD v1.0 MVP
                </span>
              </div>
            </Link>
          </div>

          {/* Right Side: Ticker, Clock, Status & User Controls */}
          <div className="flex items-center gap-2">
            {/* Notification Bell Drawer */}
            <NotificationDrawer />

            <ThemeToggle />

            {/* UTC Clock Ticker */}
            <div className="hidden lg:flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              <span>{mounted ? timeString : "--:--:--"}</span>
              <span className="text-[10px] text-slate-500">UTC</span>
            </div>

            {/* Live Stream Status Badge */}
            <Badge variant="outline" className="gap-1.5 font-mono text-[11px] h-7 bg-slate-900 border-slate-800 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>TRADINGVIEW LIVE</span>
            </Badge>

            {/* User Profile / Logout */}
            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span className="font-semibold text-slate-200 hidden sm:inline">{user.name}</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1 py-0.2 rounded font-mono">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="p-1.5 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-rose-400 transition-colors"
                  title="Logout from Terminal"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Left Sliding Navigation Panel Drawer */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "fixed top-0 left-0 h-screen w-72 bg-slate-950/95 border-r border-amber-500/30 backdrop-blur-2xl shadow-2xl z-50 flex flex-col justify-between p-4 transition-transform duration-300 ease-in-out font-sans",
          showNav ? "translate-x-0" : "-translate-x-full pointer-events-none"
        )}
      >
        {/* Panel Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                <PanelLeft className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <span className="text-xs font-mono font-extrabold tracking-wider text-slate-200 uppercase">
                SMC Navigation Menu
              </span>
            </div>
            <button
              onClick={() => setIsNavOpen(false)}
              className="p-1 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 font-mono">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsNavOpen(false)}
                  className={cn(
                    "flex items-center justify-between p-2.5 rounded-xl text-xs transition-all group",
                    isActive
                      ? "bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-transparent text-amber-300 border border-amber-500/40 font-bold shadow-md shadow-amber-500/5"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn("h-4 w-4 shrink-0", isActive ? "text-amber-400" : "text-slate-400 group-hover:text-amber-400")} />
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-200">{link.label}</span>
                      <span className="text-[10px] text-slate-500 font-sans font-normal">{link.desc}</span>
                    </div>
                  </div>
                  <ChevronRight className={cn("w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5", isActive ? "text-amber-400" : "text-slate-600")} />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Panel Footer Session Info */}
        <div className="pt-3 border-t border-slate-800 space-y-2 text-xs font-mono">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px]">Stream:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              TradingView OANDA
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Time (UTC):</span>
            <span className="text-amber-400 font-bold">{timeString}</span>
          </div>

          <div className="text-[10px] text-slate-500 text-center pt-1 font-sans">
            Hover left icon to slide • Click to lock
          </div>
        </div>
      </div>

      {/* Dimmed Overlay Backdrop when locked open via click */}
      {isNavOpen && (
        <div
          onClick={() => setIsNavOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity"
        />
      )}
    </>
  );
}

