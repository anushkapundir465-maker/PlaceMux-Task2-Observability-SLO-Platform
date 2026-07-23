import React from 'react';
import { SLOItem, SystemLog } from '../types';
import { Gauge, Clock, Flame, AlertCircle, CheckCircle2, Activity, Terminal, ShieldAlert } from 'lucide-react';

interface ObservabilitySloViewProps {
  slos: SLOItem[];
  logs: SystemLog[];
}

export const ObservabilitySloView: React.FC<ObservabilitySloViewProps> = ({ slos, logs }) => {
  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-indigo-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <Gauge className="w-4 h-4" />
            <span>Task Requirement 3 &bull; SRE Observability Suite</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">SLO & Error Budget Deep-Dive</h1>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Service Level Objectives (SLOs), Service Level Indicators (SLIs), 28-day & 7-day error budget depletion tracking, burn rate velocity monitoring, and pipeline health telemetry logs.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs bg-zinc-900/90 border border-zinc-800 px-4 py-2.5 rounded-xl font-mono">
          <Activity className="w-4 h-4 text-indigo-400" />
          <span>Active SLOs Monitored: <strong className="text-indigo-400">{slos.length} Service Targets</strong></span>
        </div>
      </div>

      {/* SLO Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {slos.map((slo) => {
          const remainingPct = Math.round(((slo.total_budget_mins - slo.spent_budget_mins) / slo.total_budget_mins) * 100);
          const isHealthy = remainingPct > 50;
          return (
            <div key={slo.id} className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex items-start justify-between border-b border-zinc-800 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block mb-0.5">{slo.service}</span>
                  <h3 className="font-bold text-lg text-white">{slo.slo_name}</h3>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                  isHealthy ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {slo.status}
                </span>
              </div>

              {/* SLI Target vs Current */}
              <div className="grid grid-cols-3 gap-3 text-xs text-center bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                <div>
                  <span className="text-zinc-500 text-[10px] block uppercase">SLO Target</span>
                  <span className="font-extrabold text-zinc-300 text-sm">{slo.target} {slo.unit}</span>
                </div>
                <div>
                  <span className="text-zinc-500 text-[10px] block uppercase">Current SLI</span>
                  <span className="font-extrabold text-emerald-400 text-sm">{slo.current_sli} {slo.unit}</span>
                </div>
                <div>
                  <span className="text-zinc-500 text-[10px] block uppercase">Rolling Window</span>
                  <span className="font-bold text-zinc-400 text-sm">{slo.window_days} Days</span>
                </div>
              </div>

              {/* Error Budget Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-zinc-400 flex items-center space-x-1">
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    <span>Error Budget Remaining</span>
                  </span>
                  <span className={isHealthy ? 'text-emerald-400' : 'text-amber-400'}>{remainingPct}% ({slo.total_budget_mins - slo.spent_budget_mins}m left)</span>
                </div>

                <div className="w-full bg-zinc-950 h-3 rounded-full overflow-hidden p-0.5 border border-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      remainingPct > 50 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-gradient-to-r from-amber-500 to-red-500'
                    }`}
                    style={{ width: `${remainingPct}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 font-mono">
                  <span>Burn Rate: <strong className="text-zinc-300">{slo.burn_rate}x</strong> (Normal: &lt; 1.0x)</span>
                  <span>Owner: <strong className="text-zinc-300">{slo.owner}</strong></span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* System Telemetry & Execution Log Console */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 shadow-md space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-blue-400" />
            <h3 className="font-bold text-sm text-white">Live Pipeline Telemetry & Execution Stream</h3>
          </div>
          <span className="text-[11px] font-mono text-zinc-500">Log Agent: SRE-FLINK-04 &bull; Tail 15 Events</span>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 font-mono text-xs max-h-72 overflow-y-auto space-y-2 custom-scrollbar">
          {logs.map((log) => (
            <div key={log.log_id} className="flex items-start space-x-3 text-zinc-300 hover:bg-zinc-900/50 p-1.5 rounded transition">
              <span className="text-zinc-500 shrink-0 text-[11px]">{log.timestamp}</span>
              <span className={`px-1.5 py-0.2 rounded font-bold text-[10px] shrink-0 ${
                log.level === 'ERROR' ? 'bg-red-500/20 text-red-400' : log.level === 'WARN' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
              }`}>
                {log.level}
              </span>
              <span className="text-indigo-400 font-semibold shrink-0">[{log.service_name}]</span>
              <span className="flex-1 text-zinc-300 truncate">{log.message}</span>
              <span className="text-zinc-500 shrink-0 text-[11px]">{log.response_time_ms}ms</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
