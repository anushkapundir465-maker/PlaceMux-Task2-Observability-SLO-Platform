import React from 'react';
import { MetricDefinition, QualityCheckResult, SLOItem, AlertItem } from '../types';
import { DollarSign, FileCheck, Users, Activity, AlertTriangle, ShieldCheck, Clock, CheckCircle2, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from 'recharts';

interface ExecutiveDashboardProps {
  metrics: MetricDefinition[];
  qualityChecks: QualityCheckResult[];
  slos: SLOItem[];
  alerts: AlertItem[];
  onNavigateTab: (tab: any) => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  metrics,
  qualityChecks,
  slos,
  alerts,
  onNavigateTab,
}) => {
  const revenueMetric = metrics.find(m => m.key === 'REVENUE') || metrics[0];
  const appsMetric = metrics.find(m => m.key === 'APPLICATIONS_COUNT') || metrics[1];
  const convMetric = metrics.find(m => m.key === 'CONVERSION_RATE') || metrics[2];
  const latencyMetric = metrics.find(m => m.key === 'LATENCY_P95') || metrics[11];

  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE');
  const criticalCount = alerts.filter(a => a.severity === 'CRITICAL' && a.status === 'ACTIVE').length;
  const passQualityCount = qualityChecks.filter(q => q.status === 'PASS').length;
  const qualityScorePct = Math.round((passQualityCount / qualityChecks.length) * 100);

  // Sample chart trend data
  const revenueTrendData = [
    { day: 'Mon', revenue: 14200, latency: 192, apps: 62 },
    { day: 'Tue', revenue: 15800, latency: 188, apps: 74 },
    { day: 'Wed', revenue: 18400, latency: 205, apps: 89 },
    { day: 'Thu', revenue: 21000, latency: 182, apps: 95 },
    { day: 'Fri', revenue: 24500, latency: 178, apps: 110 },
    { day: 'Sat', revenue: 19800, latency: 181, apps: 82 },
    { day: 'Sun', revenue: 22100, latency: 185, apps: 98 },
  ];

  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Top Banner: Global System Health Overview */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                PlaceMux Phase 3 &bull; Executive Command Center
              </h1>
            </div>
            <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
              Real-time enterprise observability summary across semantic metric calculations, automated quality assertions, SRE error budgets, and system availability targets.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">System Health</span>
              <p className="text-lg font-black text-emerald-400">98.4%</p>
            </div>
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Freshness Score</span>
              <p className="text-lg font-black text-blue-400">11.2m</p>
            </div>
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Quality Score</span>
              <p className="text-lg font-black text-emerald-400">{qualityScorePct}%</p>
            </div>
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">SLA Compliance</span>
              <p className="text-lg font-black text-indigo-400">99.9%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Revenue */}
        <div className="bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 shadow-sm transition">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Gross Platform Revenue</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-2xl font-black text-white">${revenueMetric.current_value.toLocaleString()}</h3>
            <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> +{revenueMetric.trend_pct}%
            </span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-2">Source: {revenueMetric.raw_source} &bull; Refreshed 5m ago</p>
        </div>

        {/* Card 2: Job Applications */}
        <div className="bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 shadow-sm transition">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Job Applications</span>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-2xl font-black text-white">{appsMetric.current_value.toLocaleString()}</h3>
            <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> +{appsMetric.trend_pct}%
            </span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-2">Source: {appsMetric.raw_source} &bull; Real-time stream</p>
        </div>

        {/* Card 3: Conversion Rate */}
        <div className="bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 shadow-sm transition">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Conversion Rate</span>
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-2xl font-black text-white">{convMetric.current_value}%</h3>
            <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> +{convMetric.trend_pct}%
            </span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-2">Target: &gt; 75.0% &bull; Hourly ETL</p>
        </div>

        {/* Card 4: API Latency P95 */}
        <div className="bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 shadow-sm transition">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">P95 API Response Latency</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-2xl font-black text-white">{latencyMetric.current_value} ms</h3>
            <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              <ArrowDownRight className="w-3 h-3 mr-0.5" /> {latencyMetric.trend_pct}%
            </span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-2">SLA Threshold: &lt; 250 ms &bull; 1m window</p>
        </div>
      </div>

      {/* Main Charts & Incidents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive Revenue & Latency Analytics Chart */}
        <div className="lg:col-span-2 bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-base text-white">Daily Revenue & Application Funnel Velocity</h3>
                <p className="text-xs text-zinc-400">Weekly trajectory for semantic metrics calculated from primary payments and applications feeds</p>
              </div>
              <span className="px-2.5 py-1 text-xs font-medium bg-zinc-800 text-zinc-300 rounded-md border border-zinc-700">
                7 Days Window
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                  <XAxis dataKey="day" stroke="#71717A" fontSize={11} />
                  <YAxis stroke="#71717A" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#18181B', borderColor: '#3F3F46', color: '#FFF', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-zinc-800/80 text-center text-xs">
            <div>
              <span className="text-zinc-500">7-Day Total Revenue</span>
              <p className="font-bold text-white text-sm">$145,600</p>
            </div>
            <div>
              <span className="text-zinc-500">Avg Daily Applications</span>
              <p className="font-bold text-white text-sm">88.5 / day</p>
            </div>
            <div>
              <span className="text-zinc-500">Avg API Response</span>
              <p className="font-bold text-white text-sm">183.8 ms</p>
            </div>
          </div>
        </div>

        {/* Right Col: Active Alerts & Pipeline Health Summary */}
        <div className="space-y-6">
          {/* Active Incidents Block */}
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h3 className="font-bold text-sm text-white">Active System Alerts ({activeAlerts.length})</h3>
              </div>
              <button
                onClick={() => onNavigateTab('alerts')}
                className="text-xs text-blue-400 hover:underline font-semibold"
              >
                View All &rarr;
              </button>
            </div>

            <div className="space-y-2.5">
              {alerts.slice(0, 3).map((alert) => (
                <div
                  key={alert.id}
                  onClick={() => onNavigateTab('alerts')}
                  className={`p-3 rounded-lg border text-xs cursor-pointer transition ${
                    alert.severity === 'CRITICAL'
                      ? 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20'
                      : alert.severity === 'HIGH'
                      ? 'bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/20'
                      : 'bg-zinc-800/60 border-zinc-700/60 hover:bg-zinc-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                      alert.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {alert.severity}
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono">{alert.id}</span>
                  </div>
                  <p className="font-medium text-zinc-200 line-clamp-1">{alert.title}</p>
                  <p className="text-[10px] text-zinc-400 mt-1">Source: {alert.source}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Access Navigation Box */}
          <div className="bg-gradient-to-br from-blue-900/30 via-zinc-900 to-indigo-900/30 border border-blue-500/20 rounded-2xl p-5 text-xs space-y-3">
            <h4 className="font-bold text-blue-300">Quick Observability Actions</h4>
            <p className="text-zinc-400">Deep-dive into individual task requirements or trigger quality assertions.</p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => onNavigateTab('data_quality')}
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 p-2 rounded-lg text-center font-medium border border-zinc-700/60 transition"
              >
                Data Quality Audit
              </button>
              <button
                onClick={() => onNavigateTab('slo_budgets')}
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 p-2 rounded-lg text-center font-medium border border-zinc-700/60 transition"
              >
                SLO Error Budgets
              </button>
              <button
                onClick={() => onNavigateTab('lineage')}
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 p-2 rounded-lg text-center font-medium border border-zinc-700/60 transition"
              >
                Data Lineage DAG
              </button>
              <button
                onClick={() => onNavigateTab('test_suite')}
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 p-2 rounded-lg text-center font-medium border border-zinc-700/60 transition"
              >
                Run Test Suite
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
