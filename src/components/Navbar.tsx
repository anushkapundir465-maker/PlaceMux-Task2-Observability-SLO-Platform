import React, { useState, useEffect } from 'react';
import { Activity, Bell, RefreshCw, Search, ShieldCheck, CheckCircle2, AlertTriangle, Database } from 'lucide-react';
import { TabType } from '../types';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  activeAlertCount: number;
  onRefresh: () => void;
  isRefreshing: boolean;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  setActiveTab,
  activeAlertCount,
  onRefresh,
  isRefreshing,
  searchQuery,
  setSearchQuery,
}) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0B0F17]/90 backdrop-blur-md border-b border-zinc-800 text-white px-6 py-3 flex items-center justify-between">
      {/* Brand & Sprint Badge */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg tracking-tight text-white">PlaceMux</span>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
                Phase 3
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-medium">Sprint A &bull; Observability Deep-Dive & SLOs</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-2 bg-zinc-900/80 px-3 py-1 rounded-md border border-zinc-800 text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-zinc-300 font-medium">System Health: <strong className="text-emerald-400">98.4%</strong></span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="hidden md:flex items-center relative max-w-md w-full mx-6">
        <Search className="w-4 h-4 text-zinc-400 absolute left-3 pointer-events-none" />
        <input
          type="text"
          placeholder="Search metrics, quality checks, SLOs, alerts, dictionary..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-200 placeholder-zinc-500 rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
        />
      </div>

      {/* Global Metadata & Controls */}
      <div className="flex items-center space-x-3">
        <div className="hidden xl:flex items-center space-x-2 text-xs text-zinc-400 font-mono bg-zinc-900/60 px-3 py-1.5 rounded-md border border-zinc-800">
          <Database className="w-3.5 h-3.5 text-blue-400" />
          <span>{time}</span>
        </div>

        {/* Active Alert Trigger Button */}
        <button
          onClick={() => setActiveTab('alerts')}
          className={`relative p-2 rounded-lg border transition flex items-center justify-center ${
            activeAlertCount > 0
              ? 'bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20'
              : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:bg-zinc-800'
          }`}
          title="Active System Alerts"
        >
          <Bell className="w-4 h-4" />
          {activeAlertCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {activeAlertCount}
            </span>
          )}
        </button>

        {/* Real-time Data Pipeline Trigger */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-md shadow-blue-600/20 transition disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'Syncing...' : 'Sync Pipeline'}</span>
        </button>
      </div>
    </header>
  );
};
