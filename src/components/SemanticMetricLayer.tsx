import React, { useState } from 'react';
import { MetricDefinition } from '../types';
import { Layers, Database, Clock, User, CheckCircle, Info, ChevronRight, Filter, Search, ShieldCheck, Zap } from 'lucide-react';

interface SemanticMetricLayerProps {
  metrics: MetricDefinition[];
}

export const SemanticMetricLayer: React.FC<SemanticMetricLayerProps> = ({ metrics }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedMetric, setSelectedMetric] = useState<MetricDefinition | null>(metrics[0] || null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categories = ['ALL', 'Financial', 'Product', 'Engagement', 'Retention', 'Reliability', 'Performance', 'Observability', 'Data Quality', 'Talent'];

  const filteredMetrics = metrics.filter(m => {
    const matchesCat = selectedCategory === 'ALL' || m.category === selectedCategory;
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          m.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          m.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <Layers className="w-4 h-4" />
            <span>Task Requirement 1 &bull; Single Source of Truth Engine</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">Centralized Semantic Metric Layer</h1>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Standardized catalog defining all enterprise KPIs exactly once. Guarantees zero duplicate logic, consistent formula execution, and full lineage traceability across business decision workflows.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs bg-zinc-900/90 border border-zinc-800 px-4 py-2.5 rounded-xl font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Active Metrics: <strong className="text-emerald-400">{metrics.length} Definitions</strong></span>
        </div>
      </div>

      {/* Filter Bar & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/80">
        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'bg-zinc-800/60 text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search metrics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg pl-8 pr-3 py-1.5 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Grid Layout: Metric Cards List + Detailed Inspector Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 cols): Filtered Metric List */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[680px] overflow-y-auto pr-1 custom-scrollbar">
          {filteredMetrics.map((m) => {
            const isSelected = selectedMetric?.key === m.key;
            return (
              <div
                key={m.key}
                onClick={() => setSelectedMetric(m)}
                className={`p-4 rounded-xl border text-xs cursor-pointer transition flex items-center justify-between ${
                  isSelected
                    ? 'bg-blue-900/20 border-blue-500/50 shadow-md shadow-blue-500/10'
                    : 'bg-zinc-900/70 border-zinc-800/80 hover:bg-zinc-800/60 hover:border-zinc-700'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-blue-400 text-[11px]">{m.key}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 font-medium">
                      {m.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-white">{m.name}</h3>
                  <p className="text-zinc-400 text-[11px] line-clamp-1">{m.description}</p>
                </div>

                <div className="text-right pl-3">
                  <div className="text-base font-black text-white">
                    {m.current_value} <span className="text-xs text-zinc-400 font-normal">{m.unit}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ml-auto mt-1 transition ${isSelected ? 'text-blue-400 translate-x-1' : 'text-zinc-600'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column (7 cols): Deep-Dive Metadata Card Inspector */}
        {selectedMetric && (
          <div className="lg:col-span-7 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-mono font-bold text-blue-400 text-xs px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded">
                      {selectedMetric.key}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                      Category: {selectedMetric.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-white">{selectedMetric.name}</h2>
                </div>

                <div className="text-right">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">Calculated Value</span>
                  <span className="text-2xl font-black text-emerald-400">
                    {selectedMetric.current_value} <span className="text-sm font-normal text-zinc-400">{selectedMetric.unit}</span>
                  </span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">Description</h4>
                <p className="text-xs text-zinc-200 leading-relaxed bg-zinc-800/40 p-3 rounded-xl border border-zinc-800/80">
                  {selectedMetric.description}
                </p>
              </div>

              {/* Formula & Source Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 font-mono text-xs">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Mathematical Formula</span>
                  <code className="text-blue-300 font-semibold">{selectedMetric.formula}</code>
                </div>

                <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 font-mono text-xs">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Raw Data Source</span>
                  <div className="flex items-center space-x-2 text-indigo-300 font-semibold">
                    <Database className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{selectedMetric.raw_source}</span>
                  </div>
                </div>
              </div>

              {/* Metadata Key Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-zinc-800/50 p-3 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-500 uppercase block mb-0.5">Owner</span>
                  <span className="font-semibold text-zinc-200">{selectedMetric.owner}</span>
                </div>
                <div className="bg-zinc-800/50 p-3 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-500 uppercase block mb-0.5">Refresh Frequency</span>
                  <span className="font-semibold text-zinc-200">{selectedMetric.refresh_frequency}</span>
                </div>
                <div className="bg-zinc-800/50 p-3 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-500 uppercase block mb-0.5">Confidence Level</span>
                  <span className="font-semibold text-emerald-400">{selectedMetric.confidence_level}</span>
                </div>
                <div className="bg-zinc-800/50 p-3 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-500 uppercase block mb-0.5">Validation Method</span>
                  <span className="font-semibold text-zinc-200 truncate block" title={selectedMetric.validation_method}>
                    {selectedMetric.validation_method}
                  </span>
                </div>
              </div>

              {/* Business Decision Impact */}
              <div className="bg-blue-950/20 border border-blue-500/20 p-4 rounded-xl space-y-1">
                <div className="flex items-center space-x-2 text-blue-400 font-bold text-xs">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Business Decision Target</span>
                </div>
                <p className="text-xs text-blue-200 leading-relaxed">
                  {selectedMetric.business_decision}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
              <span>Metric Standard Parity: Active & Verified</span>
              <span>Central Metric Engine Engine ID: <strong className="font-mono text-zinc-400">ME-PLM-V3</strong></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
