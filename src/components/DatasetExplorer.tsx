import React, { useState } from 'react';
import { Database, Search, Filter, FileSpreadsheet, Layers } from 'lucide-react';

export const DatasetExplorer: React.FC = () => {
  const [selectedDataset, setSelectedDataset] = useState<string>('users.csv');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const datasets = [
    { name: 'users.csv', records: 200, owner: 'Core Identity', desc: 'Registered candidates, recruiters, and admins' },
    { name: 'jobs.csv', records: 100, owner: 'Job Market', desc: 'Active and closed job postings across salary bands' },
    { name: 'applications.csv', records: 500, owner: 'Applicant Gateway', desc: 'Candidate application submissions and screening scores' },
    { name: 'payments.csv', records: 150, owner: 'Billing Engine', desc: 'Company plan subscriptions and transaction fee records' },
    { name: 'companies.csv', records: 50, owner: 'B2B Sales Ops', desc: 'Enterprise client profiles, verification, and plan tiers' },
    { name: 'sessions.csv', records: 600, owner: 'Web Analytics', desc: 'User login sessions, device types, and duration metrics' },
    { name: 'system_logs.csv', records: 800, owner: 'SRE Telemetry', desc: 'API log streams, HTTP status codes, and error traces' },
    { name: 'performance_logs.csv', records: 300, owner: 'APM Agent', desc: 'Endpoint response latency P50, P95, P99 percentile distributions' },
    { name: 'metric_events.csv', records: 400, owner: 'Kafka Stream', desc: 'Metric event stream payloads validated for ingestion' },
  ];

  // Sample static table view for selected dataset
  const getSampleRows = (name: string) => {
    if (name === 'users.csv') {
      return Array.from({ length: 8 }, (_, i) => ({
        user_id: `USR-${(i + 1).toString().padStart(4, '0')}`,
        email: `user${i + 1}@example.com`,
        role: ['Candidate', 'Recruiter', 'Admin', 'Hiring_Manager'][i % 4],
        created_at: `2026-07-${(15 + i).toString().padStart(2, '0')} 10:30:00`,
        company_id: i % 2 === 0 ? `COMP-00${i + 1}` : '',
        status: 'Active'
      }));
    }
    if (name === 'jobs.csv') {
      return Array.from({ length: 8 }, (_, i) => ({
        job_id: `JOB-${(i + 1).toString().padStart(4, '0')}`,
        company_id: `COMP-00${(i % 5) + 1}`,
        title: ['Senior Data Engineer', 'Backend Developer', 'ML Ops Engineer', 'UX Designer'][i % 4],
        category: 'Engineering',
        status: 'Active',
        salary_min: 120000 + i * 5000,
        salary_max: 160000 + i * 5000
      }));
    }
    return Array.from({ length: 8 }, (_, i) => ({
      id: `REC-${(i + 1).toString().padStart(5, '0')}`,
      timestamp: `2026-07-23 08:${(i * 5).toString().padStart(2, '0')}:00`,
      status: 'Validated',
      value: (100 + i * 25.5).toFixed(2),
      source: 'Ingestion_Stream'
    }));
  };

  const sampleRows = getSampleRows(selectedDataset);
  const sampleHeaders = sampleRows.length > 0 ? Object.keys(sampleRows[0]) : [];

  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <Database className="w-4 h-4" />
            <span>Raw Data Repository &bull; Ingestion Feeds</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">Primary CSV Dataset Explorer</h1>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Direct table viewer for all 9 PlaceMux primary datasets. Generated with realistic schemas, non-empty records, timestamps, and relational foreign keys.
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs bg-zinc-900/90 border border-zinc-800 px-4 py-2.5 rounded-xl">
          <FileSpreadsheet className="w-4 h-4 text-blue-400" />
          <span>Datasets Registered: <strong className="text-blue-400">9 Core Tables</strong></span>
        </div>
      </div>

      {/* Grid: Dataset List + Table Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (4 cols): Dataset Selector List */}
        <div className="lg:col-span-4 space-y-2">
          {datasets.map((d) => {
            const isSelected = selectedDataset === d.name;
            return (
              <div
                key={d.name}
                onClick={() => setSelectedDataset(d.name)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition ${
                  isSelected
                    ? 'bg-blue-600 text-white font-bold border-blue-400 shadow-md shadow-blue-500/20'
                    : 'bg-zinc-900/80 border-zinc-800 hover:bg-zinc-800/60'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-bold">{d.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${isSelected ? 'bg-white/20 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                    {d.records} rows
                  </span>
                </div>
                <p className={`text-[11px] ${isSelected ? 'text-blue-100' : 'text-zinc-400'}`}>{d.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Right Column (8 cols): Data Table Preview */}
        <div className="lg:col-span-8 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase block font-mono">Dataset Preview</span>
              <h3 className="font-bold text-lg text-white font-mono">{selectedDataset}</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Status: Validated CSV
            </span>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900 text-zinc-400 uppercase text-[10px] font-bold border-b border-zinc-800">
                <tr>
                  {sampleHeaders.map((h) => (
                    <th key={h} className="py-3 px-4 font-mono">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 font-mono text-[11px] text-zinc-300">
                {sampleRows.map((r, idx) => (
                  <tr key={idx} className="hover:bg-zinc-900/40 transition">
                    {sampleHeaders.map((h) => (
                      <td key={h} className="py-2.5 px-4">{String((r as any)[h])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
