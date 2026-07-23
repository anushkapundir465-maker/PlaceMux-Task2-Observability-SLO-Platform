export type TabType = 
  | 'executive'
  | 'semantic_metrics'
  | 'data_quality'
  | 'slo_budgets'
  | 'lineage'
  | 'alerts'
  | 'dictionary'
  | 'test_suite'
  | 'documentation'
  | 'datasets';

export interface MetricDefinition {
  key: string;
  name: string;
  category: 'Financial' | 'Product' | 'Engagement' | 'Retention' | 'Reliability' | 'Performance' | 'Observability' | 'Data Quality' | 'Talent';
  description: string;
  formula: string;
  raw_source: string;
  owner: string;
  refresh_frequency: string;
  business_decision: string;
  validation_method: string;
  confidence_level: string;
  current_value: number;
  unit: string;
  trend_pct: number;
  status: 'OPTIMAL' | 'WARN' | 'CRITICAL';
}

export interface QualityCheckResult {
  id: string;
  dataset: string;
  check_type: 'Freshness' | 'Volume' | 'Null Values' | 'Duplicate Rows' | 'Uniqueness' | 'Referential Integrity' | 'Completeness' | 'Timestamp Validity' | 'Non-Negative Constraints' | 'Extreme Outliers';
  status: 'PASS' | 'FAIL' | 'WARN';
  score: number;
  details: string;
  last_run: string;
}

export interface SLOItem {
  id: string;
  slo_name: string;
  service: string;
  target: number;
  current_sli: number;
  unit: string;
  window_days: number;
  total_budget_mins: number;
  spent_budget_mins: number;
  burn_rate: number; // 1.0x baseline
  status: 'HEALTHY' | 'WARNING' | 'EXHAUSTED';
  owner: string;
  trend_history: number[];
}

export interface AlertItem {
  id: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  source: string;
  triggered_at: string;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED';
  assigned_to: string;
  metric_key: string;
  details: string;
  slack_payload?: string;
  email_payload?: string;
}

export interface LineageNode {
  id: string;
  name: string;
  type: 'Raw Dataset' | 'Transformation' | 'Metric Layer' | 'Dashboard View';
  owner: string;
  status: 'OK' | 'WARN' | 'ERROR';
  record_count?: number;
  freshness_mins?: number;
}

export interface LineageEdge {
  from: string;
  to: string;
}

export interface TestResult {
  id: string;
  name: string;
  category: 'Metric' | 'Freshness' | 'Quality' | 'Uniqueness' | 'Lineage' | 'Alert' | 'Dashboard';
  status: 'PASSED' | 'FAILED' | 'RUNNING';
  duration_ms: number;
  message: string;
}

export interface SystemLog {
  log_id: string;
  timestamp: string;
  service_name: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
  response_time_ms: number;
  status_code: number;
}
