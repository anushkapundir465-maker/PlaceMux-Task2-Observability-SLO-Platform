import React, { useState } from 'react';
import { MetricDefinition } from '../types';
import { BookOpen, Search, Download, Filter, Database, ShieldCheck, Zap } from 'lucide-react';

interface MetricDictionaryViewProps {
  metrics: MetricDefinition[];
}

export const MetricDictionaryView: React.FC<MetricDictionaryViewProps> = ({ metrics }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterOwner, setFilterOwner] = useState<string>('ALL');

  const owners = ['ALL', ...Array.from(new Set(metrics.map(m => m.owner)))];

  const filteredMetrics = metrics.filter(m => {
    const matchOwner = filterOwner === 'ALL' || m.owner === filterOwner;
    const matchSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        m.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        m.formula.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        m.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchOwner && matchSearch;
  });

  const exportCSV = () => {
    const headers = ["Metric Key", "Name", "Category", "Formula", "Source Table", "Owner", "Refresh SLA", "Business Purpose", "Confidence"];
    const rows = filteredMetrics.map(m => [
      m.key, m.name, m.category, `"${m.formula}"`, m.raw_source, m.owner, m.refresh_frequency, `"${m.business_decision}"`, m.confidence_level
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "PlaceMux_Metric_Dictionary.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-indigo-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Task Requirement 5 &bull; Enterprise Data Governance</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">Searchable Metric Dictionary Repository</h1>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Centralized registry documenting every PlaceMux metric definition, mathematical formula, business target, source table lineage, owner, refresh SLA, and confidence score.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-blue-600/20 transition shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Metric Catalog (CSV)</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/80">
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <span className="text-xs font-semibold text-zinc-400 mr-1 flex items-center">
            <Filter className="w-3.5 h-3.5 mr-1" /> Owner:
          </span>
          {owners.map((owner) => (
            <button
              key={owner}
              onClick={() => setFilterOwner(owner)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition ${
                filterOwner === owner
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-zinc-800/60 text-zinc-400 hover:text-white'
              }`}
            >
              {owner}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search catalog..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg pl-8 pr-3 py-1.5 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Dictionary Table */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 text-zinc-400 uppercase text-[10px] tracking-wider border-b border-zinc-800 font-bold">
              <tr>
                <th className="py-3.5 px-4">Metric Key & Name</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Formula</th>
                <th className="py-3.5 px-4">Source Table</th>
                <th className="py-3.5 px-4">Owner Team</th>
                <th className="py-3.5 px-4">Refresh SLA</th>
                <th className="py-3.5 px-4">Business Decision Purpose</th>
                <th className="py-3.5 px-4 text-right">Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium text-zinc-300">
              {filteredMetrics.map((m) => (
                <tr key={m.key} className="hover:bg-zinc-800/40 transition">
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-blue-400 text-[11px] block">{m.key}</span>
                    <span className="font-bold text-white text-xs">{m.name}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 text-[10px]">
                      {m.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-[10px] text-blue-300 max-w-xs truncate" title={m.formula}>
                    {m.formula}
                  </td>
                  <td className="py-3 px-4 font-mono text-zinc-400 text-[11px]">{m.raw_source}</td>
                  <td className="py-3 px-4 text-zinc-300">{m.owner}</td>
                  <td className="py-3 px-4 font-mono text-zinc-400">{m.refresh_frequency}</td>
                  <td className="py-3 px-4 text-zinc-300 text-[11px] max-w-xs truncate" title={m.business_decision}>
                    {m.business_decision}
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-400 font-mono">{m.confidence_level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
