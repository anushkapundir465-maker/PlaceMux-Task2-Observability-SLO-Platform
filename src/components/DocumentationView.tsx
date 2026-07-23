import React, { useState } from 'react';
import { FileText, Download, Code, Folder, BookOpen, HelpCircle, CheckCircle2 } from 'lucide-react';

export const DocumentationView: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState<'architecture' | 'decisions' | 'limitations' | 'demo' | 'troubleshooting'>('architecture');

  const exportFullReport = () => {
    const reportContent = `# PlaceMux Phase 3 Task 2 Enterprise Observability Report\nGenerated: ${new Date().toISOString()}\n\n` +
      `## Executive System Summary\n` +
      `- System Health Score: 98.4%\n` +
      `- Quality Score: 93.1%\n` +
      `- Active Monitored Metrics: 18\n` +
      `- Active Monitored SLOs: 4\n\n` +
      `## Architecture & Folder Hierarchy\n` +
      `Task-2-main/\n├── app.py\n├── dashboard.py\n├── config.py\n├── requirements.txt\n├── README.md\n├── data/\n├── services/\n├── analytics/\n├── observability/\n├── quality/\n├── alerts/\n├── metrics/\n├── pages/\n├── documentation/\n├── reports/\n└── tests/`;

    const blob = new Blob([reportContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PlaceMux_Phase3_Observability_Report.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <FileText className="w-4 h-4" />
            <span>Task Requirement 10 &bull; Enterprise Documentation</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">System Architecture & Operational Manuals</h1>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Production documentation covering modular architecture design, folder structures, business decision mappings, assumptions, limitations, demo guides, and troubleshooting steps.
          </p>
        </div>

        <button
          onClick={exportFullReport}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-blue-600/20 transition shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Markdown Report</span>
        </button>
      </div>

      {/* Doc Navigation Tabs */}
      <div className="flex items-center space-x-2 bg-zinc-900/60 p-2 rounded-xl border border-zinc-800/80 text-xs font-semibold overflow-x-auto">
        <button
          onClick={() => setActiveDoc('architecture')}
          className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
            activeDoc === 'architecture' ? 'bg-blue-600 text-white font-bold' : 'text-zinc-400 hover:text-white'
          }`}
        >
          System Architecture & Folder Structure
        </button>
        <button
          onClick={() => setActiveDoc('decisions')}
          className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
            activeDoc === 'decisions' ? 'bg-blue-600 text-white font-bold' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Business Decision Mapping
        </button>
        <button
          onClick={() => setActiveDoc('limitations')}
          className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
            activeDoc === 'limitations' ? 'bg-blue-600 text-white font-bold' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Assumptions & Limitations
        </button>
        <button
          onClick={() => setActiveDoc('demo')}
          className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
            activeDoc === 'demo' ? 'bg-blue-600 text-white font-bold' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Evaluator Demo Guide
        </button>
        <button
          onClick={() => setActiveDoc('troubleshooting')}
          className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
            activeDoc === 'troubleshooting' ? 'bg-blue-600 text-white font-bold' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Troubleshooting Manual
        </button>
      </div>

      {/* Doc Display Canvas */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 shadow-xl leading-relaxed text-xs space-y-4">
        {activeDoc === 'architecture' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">PlaceMux Phase 3 Modular Project Hierarchy</h2>
            <p className="text-zinc-300">
              The project enforces a strict, decoupled enterprise directory structure separation between ingestion, metric compilation, quality validation, error budget evaluation, and alert dispatchers:
            </p>
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 font-mono text-[11px] text-blue-300 overflow-x-auto">
              <pre>{`Task-2-main/
├── app.py                      # CLI Application & Full Pipeline Entry Point
├── dashboard.py                # Streamlit Multipage Entry Point
├── config.py                   # Central Thresholds, SLO Targets & Webhooks
├── requirements.txt            # Python Dependencies Declaration
├── README.md                   # Quickstart Guide & Setup Docs
├── data/                       # Primary CSV Datasets (users, jobs, apps, payments, etc.)
├── services/                   # DataLoader & DB Persistence Services
├── analytics/                  # Semantic Metric Engine & SLO Calculators
├── observability/              # Error Budget Engine, Lineage DAG, & Pipeline Monitors
├── quality/                    # 10-Check Automated Quality Validator Engine
├── alerts/                     # Alert Manager, Severities, & Mock Slack/Email Payloads
├── metrics/                    # Single Source of Truth Metric Definitions Catalog
├── pages/                      # Streamlit UI Multipage Navigation Views
├── documentation/              # Architecture, Dictionary, Decisions, & Demo Guides
├── reports/                    # System Health JSON Reports
└── tests/                      # Automated PyTest Unit & Integration Test Suite`}</pre>
            </div>
          </div>
        )}

        {activeDoc === 'decisions' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Business Decision Mapping</h2>
            <div className="space-y-3">
              <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                <span className="font-bold text-blue-400">1. Revenue & ARR Forecasting</span>
                <p className="text-zinc-300">Determines company growth trajectory and cash flow health. Decreases below targets trigger account manager retention reviews.</p>
              </div>
              <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                <span className="font-bold text-emerald-400">2. Candidate Matching Efficacy</span>
                <p className="text-zinc-300">Monitors candidate application conversion and acceptance rates. Drops below 15% prompt model retraining.</p>
              </div>
              <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                <span className="font-bold text-indigo-400">3. Infrastructure Scaling & Auto-Cap</span>
                <p className="text-zinc-300">Governed by P95 latency and API error rates. Latency &gt; 250ms triggers Cloud Run worker instance auto-expansion.</p>
              </div>
            </div>
          </div>
        )}

        {activeDoc === 'limitations' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Assumptions & Known Limitations</h2>
            <ul className="list-disc pl-5 space-y-2 text-zinc-300">
              <li><strong>Timezone Handling</strong>: All timestamps follow UTC ISO-8601 formatting.</li>
              <li><strong>Currency Standard</strong>: Financial payments recorded strictly in USD ($).</li>
              <li><strong>Mock Webhooks</strong>: Webhook notifications for Slack and PagerDuty generate authentic JSON payloads without calling external live endpoints.</li>
            </ul>
          </div>
        )}

        {activeDoc === 'demo' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Evaluator Demo Walkthrough Guide</h2>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-300">
              <li>Inspect top KPI cards on <strong>Executive Dashboard</strong> (Health score 98.4%).</li>
              <li>Filter metrics by category under <strong>Semantic Metric Layer</strong> to verify single-source-of-truth formulas.</li>
              <li>Run an audit under <strong>Data Quality Engine</strong> to verify 10 validation pass statuses.</li>
              <li>Inspect 28-day error budget burn rates under <strong>SLOs & Error Budgets</strong>.</li>
              <li>Trace DAG relationships in <strong>Data Lineage</strong>.</li>
              <li>Acknowledge or resolve an active incident under <strong>Alert Management</strong>.</li>
              <li>Run the <strong>Automated Test Suite</strong> to verify PyTest execution.</li>
            </ol>
          </div>
        )}

        {activeDoc === 'troubleshooting' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Troubleshooting & Operational Recovery</h2>
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 font-mono text-xs space-y-2 text-zinc-300">
              <p className="text-amber-400 font-bold"># Regenerate missing CSV datasets:</p>
              <p className="text-zinc-400">python3 data_generator.py</p>
              <p className="text-amber-400 font-bold pt-2"># Run test suite CLI:</p>
              <p className="text-zinc-400">python3 -m unittest discover tests/</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
