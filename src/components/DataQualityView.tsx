import React, { useState } from 'react';
import { QualityCheckResult } from '../types';
import { ShieldCheck, CheckCircle2, XCircle, AlertTriangle, RefreshCw, Database, Filter, Search, BarChart2 } from 'lucide-react';

interface DataQualityViewProps {
  checks: QualityCheckResult[];
  onTriggerAudit: () => void;
  isAuditing: boolean;
}

export const DataQualityView: React.FC<DataQualityViewProps> = ({ checks, onTriggerAudit, isAuditing }) => {
  const [filterDataset, setFilterDataset] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const datasets = ['ALL', 'users.csv', 'jobs.csv', 'applications.csv', 'payments.csv', 'companies.csv', 'sessions.csv', 'system_logs.csv', 'performance_logs.csv'];

  const filteredChecks = checks.filter(c => {
    const matchData = filterDataset === 'ALL' || c.dataset === filterDataset;
    const matchStatus = filterStatus === 'ALL' || c.status === filterStatus;
    const matchSearch = c.check_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        c.details.toLowerCase().includes(searchTerm.toLowerCase());
    return matchData && matchStatus && matchSearch;
  });

  const passCount = checks.filter(c => c.status === 'PASS').length;
  const failCount = checks.filter(c => c.status === 'FAIL').length;
  const warnCount = checks.filter(c => c.status === 'WARN').length;
  const totalScoreAvg = Math.round(checks.reduce((acc, c) => acc + c.score, 0) / (checks.length || 1));

  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Task Requirements 2 & 7 &bull; Automated Governance</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">Automated Data Quality Monitoring</h1>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Continuous assertion testing across 10 validation rules: Freshness, Volume, Null values, Duplicates, Uniqueness, Referential Integrity, Completeness, Timestamp validity, Non-negative bounds, and Outliers.
          </p>
        </div>

        <button
          onClick={onTriggerAudit}
          disabled={isAuditing}
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-emerald-600/20 transition disabled:opacity-50 shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${isAuditing ? 'animate-spin' : ''}`} />
          <span>{isAuditing ? 'Executing Quality Audit...' : 'Re-Run Automated Suite'}</span>
        </button>
      </div>

      {/* Summary Score Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Overall Quality Score</span>
            <p className="text-2xl font-black text-emerald-400">{totalScoreAvg}%</p>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Passed Assertions</span>
            <p className="text-2xl font-black text-white">{passCount} <span className="text-xs text-zinc-400 font-normal">/ {checks.length}</span></p>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Quality Warnings</span>
            <p className="text-2xl font-black text-amber-400">{warnCount}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Failed Validations</span>
            <p className="text-2xl font-black text-red-400">{failCount}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20">
            <XCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/80">
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <span className="text-xs font-semibold text-zinc-400 mr-1 flex items-center">
            <Filter className="w-3.5 h-3.5 mr-1" /> Dataset:
          </span>
          {datasets.map((d) => (
            <button
              key={d}
              onClick={() => setFilterDataset(d)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition ${
                filterDataset === d
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-zinc-800/60 text-zinc-400 hover:text-white'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search checks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg pl-8 pr-3 py-1.5 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Main Table of Assertions */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 text-zinc-400 uppercase text-[10px] tracking-wider border-b border-zinc-800 font-bold">
              <tr>
                <th className="py-3.5 px-4">Dataset</th>
                <th className="py-3.5 px-4">Quality Assertion Check</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Score</th>
                <th className="py-3.5 px-4">Validation Output Details</th>
                <th className="py-3.5 px-4 text-right">Last Execution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium text-zinc-300">
              {filteredChecks.map((check) => (
                <tr key={check.id} className="hover:bg-zinc-800/40 transition">
                  <td className="py-3 px-4 font-mono font-semibold text-blue-400 flex items-center space-x-1.5">
                    <Database className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{check.dataset}</span>
                  </td>
                  <td className="py-3 px-4 font-bold text-white">{check.check_type}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center space-x-1 ${
                      check.status === 'PASS'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : check.status === 'WARN'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {check.status === 'PASS' && <CheckCircle2 className="w-3 h-3 mr-0.5" />}
                      {check.status === 'WARN' && <AlertTriangle className="w-3 h-3 mr-0.5" />}
                      {check.status === 'FAIL' && <XCircle className="w-3 h-3 mr-0.5" />}
                      <span>{check.status}</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-white">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-full ${check.score >= 90 ? 'bg-emerald-500' : check.score >= 70 ? 'bg-amber-500' : 'bg-red-500'}`}
                          style={{ width: `${check.score}%` }}
                        ></div>
                      </div>
                      <span>{check.score}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-zinc-300 text-[11px] leading-relaxed max-w-xs truncate" title={check.details}>
                    {check.details}
                  </td>
                  <td className="py-3 px-4 text-right text-zinc-500 font-mono text-[11px]">{check.last_run}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
