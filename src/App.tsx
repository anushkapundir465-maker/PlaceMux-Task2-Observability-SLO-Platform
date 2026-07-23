import React, { useState } from 'react';
import { TabType, MetricDefinition, QualityCheckResult, SLOItem, AlertItem, TestResult } from './types';
import { METRIC_CATALOG_DATA, QUALITY_CHECKS_DATA, SLO_DATA, ALERT_DATA, LINEAGE_NODES, LINEAGE_EDGES, SYSTEM_LOGS_SAMPLE, TEST_SUITE_DATA } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { SemanticMetricLayer } from './components/SemanticMetricLayer';
import { DataQualityView } from './components/DataQualityView';
import { ObservabilitySloView } from './components/ObservabilitySloView';
import { DataLineageView } from './components/DataLineageView';
import { AlertManagementView } from './components/AlertManagementView';
import { MetricDictionaryView } from './components/MetricDictionaryView';
import { TestSuiteRunner } from './components/TestSuiteRunner';
import { DocumentationView } from './components/DocumentationView';
import { DatasetExplorer } from './components/DatasetExplorer';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('executive');
  const [metrics, setMetrics] = useState<MetricDefinition[]>(METRIC_CATALOG_DATA);
  const [qualityChecks, setQualityChecks] = useState<QualityCheckResult[]>(QUALITY_CHECKS_DATA);
  const [slos, setSlos] = useState<SLOItem[]>(SLO_DATA);
  const [alerts, setAlerts] = useState<AlertItem[]>(ALERT_DATA);
  const [testResults, setTestResults] = useState<TestResult[]>(TEST_SUITE_DATA);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [isRunningTests, setIsRunningTests] = useState<boolean>(false);

  const activeAlertCount = alerts.filter(a => a.status === 'ACTIVE').length;

  const handleRefreshPipeline = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      // Simulate minor metric jitter to reflect live sync
      setMetrics(prev => prev.map(m => {
        if (m.key === 'REVENUE') return { ...m, current_value: Math.round(m.current_value + Math.random() * 500) };
        if (m.key === 'APPLICATIONS_COUNT') return { ...m, current_value: m.current_value + Math.floor(Math.random() * 3) };
        if (m.key === 'LATENCY_P95') return { ...m, current_value: Number((180 + Math.random() * 15).toFixed(1)) };
        return m;
      }));
      setIsRefreshing(false);
    }, 1200);
  };

  const handleTriggerQualityAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setQualityChecks(prev => prev.map(q => ({ ...q, last_run: 'Just now' })));
      setIsAuditing(false);
    }, 1000);
  };

  const handleRunTests = () => {
    setIsRunningTests(true);
    setTimeout(() => {
      setTestResults(prev => prev.map(t => ({ ...t, status: 'PASSED' as const })));
      setIsRunningTests(false);
    }, 1500);
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'ACKNOWLEDGED' as const } : a));
  };

  const handleResolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'RESOLVED' as const } : a));
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-zinc-100 flex flex-col font-sans antialiased">
      {/* Top Fixed Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeAlertCount={activeAlertCount}
        onRefresh={handleRefreshPipeline}
        isRefreshing={isRefreshing}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeAlertCount={activeAlertCount}
        />

        {/* View Router */}
        <main className="flex-1 overflow-y-auto bg-[#0D1117] custom-scrollbar">
          {activeTab === 'executive' && (
            <ExecutiveDashboard
              metrics={metrics}
              qualityChecks={qualityChecks}
              slos={slos}
              alerts={alerts}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'semantic_metrics' && (
            <SemanticMetricLayer metrics={metrics} />
          )}

          {activeTab === 'data_quality' && (
            <DataQualityView
              checks={qualityChecks}
              onTriggerAudit={handleTriggerQualityAudit}
              isAuditing={isAuditing}
            />
          )}

          {activeTab === 'slo_budgets' && (
            <ObservabilitySloView slos={slos} logs={SYSTEM_LOGS_SAMPLE} />
          )}

          {activeTab === 'lineage' && (
            <DataLineageView nodes={LINEAGE_NODES} edges={LINEAGE_EDGES} />
          )}

          {activeTab === 'alerts' && (
            <AlertManagementView
              alerts={alerts}
              onAcknowledge={handleAcknowledgeAlert}
              onResolve={handleResolveAlert}
            />
          )}

          {activeTab === 'dictionary' && (
            <MetricDictionaryView metrics={metrics} />
          )}

          {activeTab === 'test_suite' && (
            <TestSuiteRunner
              testResults={testResults}
              onRunTests={handleRunTests}
              isRunning={isRunningTests}
            />
          )}

          {activeTab === 'documentation' && (
            <DocumentationView />
          )}

          {activeTab === 'datasets' && (
            <DatasetExplorer />
          )}
        </main>
      </div>
    </div>
  );
}
