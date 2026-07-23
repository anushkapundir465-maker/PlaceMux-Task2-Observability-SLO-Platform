import React from 'react';
import { LayoutDashboard, Layers, ShieldCheck, Gauge, GitFork, AlertTriangle, BookOpen, Terminal, FileText, Database } from 'lucide-react';
import { TabType } from '../types';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  activeAlertCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, activeAlertCount }) => {
  const navigationItems = [
    { id: 'executive' as TabType, label: 'Executive Dashboard', icon: LayoutDashboard, badge: 'KPI' },
    { id: 'semantic_metrics' as TabType, label: 'Semantic Metric Layer', icon: Layers, badge: 'Engine' },
    { id: 'data_quality' as TabType, label: 'Data Quality Engine', icon: ShieldCheck, badge: 'Pass' },
    { id: 'slo_budgets' as TabType, label: 'SLOs & Error Budgets', icon: Gauge, badge: '28D' },
    { id: 'lineage' as TabType, label: 'Interactive Data Lineage', icon: GitFork, badge: 'DAG' },
    { id: 'alerts' as TabType, label: 'Alert Management', icon: AlertTriangle, badge: activeAlertCount > 0 ? `${activeAlertCount}` : undefined, isDanger: activeAlertCount > 0 },
    { id: 'dictionary' as TabType, label: 'Metric Dictionary', icon: BookOpen, badge: '18' },
    { id: 'test_suite' as TabType, label: 'Automated Test Suite', icon: Terminal, badge: 'Test' },
    { id: 'documentation' as TabType, label: 'Docs & System Reports', icon: FileText, badge: 'Docs' },
    { id: 'datasets' as TabType, label: 'Raw Dataset Explorer', icon: Database, badge: '9 CSV' },
  ];

  return (
    <aside className="w-64 bg-[#0B0F17] border-r border-zinc-800/80 flex flex-col justify-between shrink-0 select-none">
      <div className="p-4 space-y-6">
        <div>
          <h2 className="text-[11px] font-bold tracking-wider uppercase text-zinc-500 px-3 mb-2">
            Observability Modules
          </h2>
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition group ${
                    isActive
                      ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/20'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-zinc-400 group-hover:text-blue-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        item.isDanger
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-zinc-800/80 text-xs text-zinc-500 space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span>PlaceMux Engine</span>
          <span className="text-zinc-400 font-semibold">v3.2.0</span>
        </div>
        <div className="flex items-center space-x-1.5 text-[11px] text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>Zero SLA Violations Today</span>
        </div>
      </div>
    </aside>
  );
};
