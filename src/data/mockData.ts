import { MetricDefinition, QualityCheckResult, SLOItem, AlertItem, LineageNode, LineageEdge, TestResult, SystemLog } from '../types';

export const METRIC_CATALOG_DATA: MetricDefinition[] = [
  {
    key: 'REVENUE',
    name: 'Total Platform Revenue',
    category: 'Financial',
    description: 'Gross completed payment amounts collected across all company subscription tiers and transaction fees.',
    formula: "SUM(payments.amount WHERE status = 'Completed')",
    raw_source: 'payments.csv',
    owner: 'Finance & Billing Data Team',
    refresh_frequency: '5 Minutes',
    business_decision: 'Evaluates ARR targets, enterprise plan profitability, and cash flow health.',
    validation_method: 'Non-negative constraint & bank transaction settlement reconciliation.',
    confidence_level: 'High (99.8%)',
    current_value: 192769.00,
    unit: '$',
    trend_pct: 12.4,
    status: 'OPTIMAL'
  },
  {
    key: 'APPLICATIONS_COUNT',
    name: 'Total Job Applications',
    category: 'Product',
    description: 'Total volume of candidate job application submissions processed across PlaceMux active postings.',
    formula: 'COUNT(applications.application_id)',
    raw_source: 'applications.csv',
    owner: 'Candidate Engagement Analytics',
    refresh_frequency: 'Real-time',
    business_decision: 'Determines candidate marketplace liquidity, post attractiveness, and funnel throughput.',
    validation_method: 'Uniqueness of application_id and referential integrity check on job_id.',
    confidence_level: 'High (100%)',
    current_value: 500,
    unit: 'apps',
    trend_pct: 8.2,
    status: 'OPTIMAL'
  },
  {
    key: 'CONVERSION_RATE',
    name: 'Application Conversion Rate',
    category: 'Product',
    description: 'Percentage of candidate session interactions resulting in completed job application submissions.',
    formula: '(COUNT(DISTINCT applications.application_id) / COUNT(DISTINCT sessions.session_id)) * 100',
    raw_source: 'sessions.csv, applications.csv',
    owner: 'Growth & UX Analytics',
    refresh_frequency: 'Hourly',
    business_decision: 'Guides UX conversion optimization, drop-off friction mitigation, and marketing allocation.',
    validation_method: 'Bounded mathematical ratio check between 0.0% and 100.0%.',
    confidence_level: 'Medium-High (98.5%)',
    current_value: 83.33,
    unit: '%',
    trend_pct: 3.1,
    status: 'OPTIMAL'
  },
  {
    key: 'ACCEPTANCE_RATE',
    name: 'Candidate Acceptance Rate',
    category: 'Talent',
    description: 'Ratio of submitted applications transitioning into Accepted status relative to overall volume.',
    formula: "(COUNT(applications WHERE status = 'Accepted') / COUNT(applications.application_id)) * 100",
    raw_source: 'applications.csv',
    owner: 'Talent Matching AI Team',
    refresh_frequency: 'Daily',
    business_decision: 'Assesses candidate screening match scores and employer hiring efficiency.',
    validation_method: 'Referential integrity matching with company hiring decision logs.',
    confidence_level: 'High (99.0%)',
    current_value: 16.0,
    unit: '%',
    trend_pct: -1.2,
    status: 'OPTIMAL'
  },
  {
    key: 'ACTIVE_USERS',
    name: 'Active Platform Users',
    category: 'Engagement',
    description: 'Distinct active candidate and employer accounts initiating at least one session in trailing 24h.',
    formula: 'COUNT(DISTINCT sessions.user_id)',
    raw_source: 'sessions.csv',
    owner: 'Core Identity Team',
    refresh_frequency: '15 Minutes',
    business_decision: 'Informs cloud service auto-scaling and platform active user retention baselines.',
    validation_method: 'User status = Active identity check.',
    confidence_level: 'High (99.5%)',
    current_value: 191,
    unit: 'users',
    trend_pct: 5.8,
    status: 'OPTIMAL'
  },
  {
    key: 'DAU',
    name: 'Daily Active Users (DAU)',
    category: 'Engagement',
    description: 'Count of unique user accounts recording interactions within a 24-hour UTC window.',
    formula: 'COUNT(DISTINCT user_id WHERE start_time >= CURRENT_DATE - 1)',
    raw_source: 'sessions.csv',
    owner: 'Core Platform Engineering',
    refresh_frequency: 'Hourly',
    business_decision: 'Primary executive health indicator for daily platform engagement.',
    validation_method: 'Time-bounded window set deduplication.',
    confidence_level: 'High (100%)',
    current_value: 191,
    unit: 'users',
    trend_pct: 4.2,
    status: 'OPTIMAL'
  },
  {
    key: 'MAU',
    name: 'Monthly Active Users (MAU)',
    category: 'Engagement',
    description: 'Count of unique user accounts recording interactions within trailing 30 days.',
    formula: 'COUNT(DISTINCT user_id WHERE start_time >= CURRENT_DATE - 30)',
    raw_source: 'sessions.csv',
    owner: 'Core Platform Engineering',
    refresh_frequency: 'Daily',
    business_decision: 'Evaluates long-term product adoption and customer lifecycle velocity.',
    validation_method: 'Trailing 30-day window aggregation.',
    confidence_level: 'High (100%)',
    current_value: 343,
    unit: 'users',
    trend_pct: 14.5,
    status: 'OPTIMAL'
  },
  {
    key: 'RETENTION',
    name: '30-Day User Retention',
    category: 'Retention',
    description: 'Percentage of active cohort users from 30 days prior who remained active today.',
    formula: '(Users_Active_Day_0_and_Day_30 / Users_Active_Day_0) * 100',
    raw_source: 'sessions.csv, users.csv',
    owner: 'Customer Success Operations',
    refresh_frequency: 'Daily',
    business_decision: 'Measures core product stickiness and long-term customer value creation.',
    validation_method: 'Cohort overlap set intersections.',
    confidence_level: 'Medium (96.0%)',
    current_value: 84.5,
    unit: '%',
    trend_pct: 1.8,
    status: 'OPTIMAL'
  },
  {
    key: 'CHURN',
    name: 'Monthly Customer Churn Rate',
    category: 'Retention',
    description: 'Percentage of registered company accounts that cancelled or downgraded subscriptions.',
    formula: '(Cancelled_Companies / Total_Active_Companies_Start_of_Month) * 100',
    raw_source: 'companies.csv, payments.csv',
    owner: 'Revenue Operations',
    refresh_frequency: 'Daily',
    business_decision: 'Triggers automated customer success playbooks for at-risk enterprise accounts.',
    validation_method: 'Reconciliation with payment failure webhook logs.',
    confidence_level: 'High (99.0%)',
    current_value: 2.1,
    unit: '%',
    trend_pct: -0.4,
    status: 'OPTIMAL'
  },
  {
    key: 'ERROR_RATE',
    name: 'System API Error Rate',
    category: 'Reliability',
    description: 'Percentage of HTTP requests resulting in 5xx server errors over total incoming API volume.',
    formula: "(COUNT(system_logs WHERE level = 'ERROR') / COUNT(system_logs.log_id)) * 100",
    raw_source: 'system_logs.csv',
    owner: 'SRE & Core Infrastructure',
    refresh_frequency: '1 Minute',
    business_decision: 'Triggers PagerDuty SRE incident escalations and circuit breakers.',
    validation_method: 'HTTP status code range [500-599] count.',
    confidence_level: 'High (100%)',
    current_value: 0.08,
    unit: '%',
    trend_pct: -0.02,
    status: 'OPTIMAL'
  },
  {
    key: 'SUCCESS_RATE',
    name: 'Pipeline Execution Success Rate',
    category: 'Reliability',
    description: 'Percentage of ETL pipeline data ingestion jobs completed without fatal retries.',
    formula: '100.0 - ERROR_RATE',
    raw_source: 'system_logs.csv, performance_logs.csv',
    owner: 'Data Engineering Lead',
    refresh_frequency: '5 Minutes',
    business_decision: 'Verifies data ingestion pipeline health and downstream table readiness.',
    validation_method: 'Inverse error rate calculation parity check.',
    confidence_level: 'High (100%)',
    current_value: 99.92,
    unit: '%',
    trend_pct: 0.05,
    status: 'OPTIMAL'
  },
  {
    key: 'LATENCY_P95',
    name: 'API Response Latency (P95)',
    category: 'Performance',
    description: '95th percentile response latency threshold for API request executions.',
    formula: 'PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY response_time_ms)',
    raw_source: 'performance_logs.csv',
    owner: 'Backend Platform Team',
    refresh_frequency: '1 Minute',
    business_decision: 'Governs Cloud Run instance auto-scaling caps and database read replica load.',
    validation_method: 'Statistical percentile interpolation.',
    confidence_level: 'High (99.2%)',
    current_value: 185.4,
    unit: 'ms',
    trend_pct: -15.2,
    status: 'OPTIMAL'
  },
  {
    key: 'AVAILABILITY',
    name: 'Service Availability SLA',
    category: 'Reliability',
    description: 'System uptime availability percentage measured by synthetic heartbeats over total window.',
    formula: '((Total_Minutes - Downtime_Minutes) / Total_Minutes) * 100',
    raw_source: 'system_logs.csv',
    owner: 'SRE Infrastructure Team',
    refresh_frequency: 'Continuous',
    business_decision: 'Determines contractual SLA rebate liability and client uptime reporting.',
    validation_method: 'Synthetic health probe response cross-verification.',
    confidence_level: 'High (99.9%)',
    current_value: 99.94,
    unit: '%',
    trend_pct: 0.01,
    status: 'OPTIMAL'
  },
  {
    key: 'SLA_COMPLIANCE',
    name: 'Data Pipeline SLA Compliance',
    category: 'Observability',
    description: 'Percentage of scheduled data refresh pipelines delivering updated data within SLA targets.',
    formula: '(Pipelines_Meeting_SLA / Total_Pipelines) * 100',
    raw_source: 'performance_logs.csv',
    owner: 'Data Governance Lead',
    refresh_frequency: '15 Minutes',
    business_decision: 'Assesses pipeline reliability and informs overall data trust governance score.',
    validation_method: 'Timestamp delta window check.',
    confidence_level: 'High (99.5%)',
    current_value: 98.8,
    unit: '%',
    trend_pct: 0.5,
    status: 'OPTIMAL'
  },
  {
    key: 'FRESHNESS',
    name: 'Data Freshness Lag',
    category: 'Observability',
    description: 'Time elapsed in minutes since the most recent timestamp entry across landing tables.',
    formula: 'TIMESTAMPDIFF(MINUTE, MAX(timestamp), CURRENT_TIMESTAMP)',
    raw_source: 'All Ingestion CSVs',
    owner: 'Analytics Engineering',
    refresh_frequency: '5 Minutes',
    business_decision: 'Flags stale data pipelines before business decisions rely on outdated records.',
    validation_method: 'System UTC clock delta evaluation.',
    confidence_level: 'High (100%)',
    current_value: 11.2,
    unit: 'mins',
    trend_pct: -2.1,
    status: 'OPTIMAL'
  },
  {
    key: 'COMPLETENESS',
    name: 'Record Field Completeness',
    category: 'Data Quality',
    description: 'Proportion of schema fields populated with valid non-null values.',
    formula: '((Total_Cells - Null_Cells) / Total_Cells) * 100',
    raw_source: 'All Primary CSV Tables',
    owner: 'Data Quality Governance',
    refresh_frequency: 'Hourly',
    business_decision: 'Monitors database schema migration accuracy and API payload integrity.',
    validation_method: 'Column-wise null value scan across all tables.',
    confidence_level: 'High (99.8%)',
    current_value: 98.9,
    unit: '%',
    trend_pct: 0.2,
    status: 'OPTIMAL'
  },
  {
    key: 'UNIQUENESS',
    name: 'Primary Key Uniqueness',
    category: 'Data Quality',
    description: 'Percentage of table records maintaining distinct primary key identifiers.',
    formula: '(COUNT(DISTINCT primary_id) / COUNT(primary_id)) * 100',
    raw_source: 'All Primary CSV Tables',
    owner: 'Data Architecture Team',
    refresh_frequency: 'Hourly',
    business_decision: 'Prevents record duplicate inflation in executive reporting.',
    validation_method: 'Primary key hash set uniqueness assertion.',
    confidence_level: 'High (100%)',
    current_value: 100.0,
    unit: '%',
    trend_pct: 0.0,
    status: 'OPTIMAL'
  },
  {
    key: 'NULL_PERCENTAGE',
    name: 'Null Field Ratio',
    category: 'Data Quality',
    description: 'Proportion of missing or null attribute values across all dataset rows.',
    formula: '(COUNT(Null_Cells) / Total_Cells) * 100',
    raw_source: 'All Primary CSV Tables',
    owner: 'Data Engineering',
    refresh_frequency: 'Hourly',
    business_decision: 'Flags missing upstream data ingestion feeds and null payload bugs.',
    validation_method: 'Global schema null matrix scan.',
    confidence_level: 'High (99.9%)',
    current_value: 0.8,
    unit: '%',
    trend_pct: -0.1,
    status: 'OPTIMAL'
  }
];

export const QUALITY_CHECKS_DATA: QualityCheckResult[] = [
  { id: 'QC-01', dataset: 'users.csv', check_type: 'Freshness', status: 'PASS', score: 98.5, details: 'Latest record: 2026-07-23 08:10:00 UTC (Lag: 6.9 hrs)', last_run: '1 min ago' },
  { id: 'QC-02', dataset: 'users.csv', check_type: 'Volume', status: 'PASS', score: 100.0, details: 'Record count: 200 rows (Expected > 10)', last_run: '1 min ago' },
  { id: 'QC-03', dataset: 'users.csv', check_type: 'Null Values', status: 'PASS', score: 99.2, details: 'Null cell ratio: 0.8% (Below 5.0% threshold)', last_run: '1 min ago' },
  { id: 'QC-04', dataset: 'users.csv', check_type: 'Uniqueness', status: 'PASS', score: 100.0, details: 'user_id primary key 100% unique', last_run: '1 min ago' },
  
  { id: 'QC-05', dataset: 'jobs.csv', check_type: 'Freshness', status: 'PASS', score: 97.2, details: 'Latest record: 2026-07-23 07:45:00 UTC (Lag: 7.5 hrs)', last_run: '1 min ago' },
  { id: 'QC-06', dataset: 'jobs.csv', check_type: 'Non-Negative Constraints', status: 'PASS', score: 100.0, details: 'salary_min and salary_max non-negative verified', last_run: '1 min ago' },
  
  { id: 'QC-07', dataset: 'applications.csv', check_type: 'Referential Integrity', status: 'PASS', score: 100.0, details: 'job_id foreign key constraint: 0 orphan records', last_run: '1 min ago' },
  { id: 'QC-08', dataset: 'applications.csv', check_type: 'Completeness', status: 'PASS', score: 98.9, details: 'screening_score average completeness: 98.9%', last_run: '1 min ago' },
  { id: 'QC-09', dataset: 'applications.csv', check_type: 'Timestamp Validity', status: 'PASS', score: 100.0, details: 'All 500 applied_at timestamps parse correctly', last_run: '1 min ago' },
  
  { id: 'QC-10', dataset: 'payments.csv', check_type: 'Freshness', status: 'PASS', score: 96.0, details: 'Latest payment: 2026-07-23 08:00:00 UTC (Lag: 8.2 hrs)', last_run: '1 min ago' },
  { id: 'QC-11', dataset: 'payments.csv', check_type: 'Non-Negative Constraints', status: 'PASS', score: 100.0, details: 'Transaction amounts strictly > $0.00', last_run: '1 min ago' },
  
  { id: 'QC-12', dataset: 'performance_logs.csv', check_type: 'Extreme Outliers', status: 'PASS', score: 95.0, details: 'P95 latency outliers (3x IQR): 2 instances detected', last_run: '1 min ago' }
];

export const SLO_DATA: SLOItem[] = [
  {
    id: 'SLO-01',
    slo_name: 'API Availability SLA',
    service: 'Core Gateway API',
    target: 99.9,
    current_sli: 99.94,
    unit: '%',
    window_days: 28,
    total_budget_mins: 40.32,
    spent_budget_mins: 9.68,
    burn_rate: 0.24,
    status: 'HEALTHY',
    owner: 'SRE Core Team',
    trend_history: [99.91, 99.92, 99.95, 99.93, 99.94, 99.94, 99.94]
  },
  {
    id: 'SLO-02',
    slo_name: 'P95 API Response Latency',
    service: 'Job & Search Engine',
    target: 250.0,
    current_sli: 185.4,
    unit: 'ms',
    window_days: 28,
    total_budget_mins: 100.0,
    spent_budget_mins: 18.2,
    burn_rate: 0.18,
    status: 'HEALTHY',
    owner: 'Backend Platform',
    trend_history: [210, 198, 192, 189, 186, 185, 185.4]
  },
  {
    id: 'SLO-03',
    slo_name: 'Data Pipeline Freshness',
    service: 'Analytics Ingestion Pipeline',
    target: 15.0,
    current_sli: 11.2,
    unit: 'mins',
    window_days: 7,
    total_budget_mins: 60.0,
    spent_budget_mins: 12.0,
    burn_rate: 0.20,
    status: 'HEALTHY',
    owner: 'Data Engineering',
    trend_history: [14.2, 13.8, 12.5, 12.0, 11.8, 11.5, 11.2]
  },
  {
    id: 'SLO-04',
    slo_name: 'Data Quality Pass Rate',
    service: 'Data Quality Governance',
    target: 98.0,
    current_sli: 98.8,
    unit: '%',
    window_days: 28,
    total_budget_mins: 100.0,
    spent_budget_mins: 22.5,
    burn_rate: 0.23,
    status: 'HEALTHY',
    owner: 'Data Governance Lead',
    trend_history: [98.1, 98.3, 98.5, 98.6, 98.7, 98.8, 98.8]
  }
];

export const ALERT_DATA: AlertItem[] = [
  {
    id: 'ALT-9041',
    severity: 'CRITICAL',
    title: 'API P95 Latency Spike on /api/v1/applications',
    source: 'APM Performance Monitor',
    triggered_at: '2026-07-23 08:02:15 UTC',
    status: 'ACTIVE',
    assigned_to: 'On-Call SRE (Alex M.)',
    metric_key: 'LATENCY_P95',
    details: 'P95 response time spiked to 512ms over a 5m window exceeding 450ms critical threshold.',
    slack_payload: JSON.stringify({
      channel: "#sre-alerts-critical",
      username: "PlaceMux-AlertBot",
      attachments: [{
        color: "#EF4444",
        title: "CRITICAL: API P95 Latency Threshold Violated",
        fields: [
          { title: "Endpoint", value: "/api/v1/applications", short: true },
          { title: "Observed P95", value: "512ms", short: true },
          { title: "SLA Limit", value: "250ms", short: true },
          { title: "Runbook", value: "https://wiki.placemux.internal/runbooks/latency-spike", short: true }
        ]
      }]
    }, null, 2),
    email_payload: `Subject: [CRITICAL ALERT] PlaceMux Latency SLA Violation\nTo: data-sre-alerts@placemux.internal\n\nAlert ID: ALT-9041\nSeverity: CRITICAL\nService: /api/v1/applications\nP95 Latency: 512ms (Target: < 250ms)\n\nImmediate Action Required: Check Cloud Run instance allocation and DB connection pools.`
  },
  {
    id: 'ALT-9038',
    severity: 'HIGH',
    title: 'Stale Data Pipeline: payments.csv Ingestion Lag',
    source: 'Data Freshness Monitor',
    triggered_at: '2026-07-23 07:34:00 UTC',
    status: 'ACKNOWLEDGED',
    assigned_to: 'Data Ops (Elena R.)',
    metric_key: 'FRESHNESS',
    details: 'No new payments records ingested into staging table for 42 minutes.',
    slack_payload: JSON.stringify({
      channel: "#data-pipeline-alerts",
      attachments: [{
        color: "#F59E0B",
        title: "HIGH: Ingestion Lag Exceeded Threshold",
        fields: [{ title: "Table", value: "payments.csv" }, { title: "Lag", value: "42 mins" }]
      }]
    }, null, 2)
  },
  {
    id: 'ALT-9022',
    severity: 'MEDIUM',
    title: 'Null Ratio Spike in applications.csv (screening_score)',
    source: 'Data Quality Inspector',
    triggered_at: '2026-07-23 05:15:00 UTC',
    status: 'RESOLVED',
    assigned_to: 'Analytics Eng (David K.)',
    metric_key: 'NULL_PERCENTAGE',
    details: 'Null cell ratio reached 4.8% due to temporary LLM scoring model timeout.',
    slack_payload: JSON.stringify({ channel: "#data-quality", text: "RESOLVED: Null ratio normalized to 0.8%" })
  },
  {
    id: 'ALT-9015',
    severity: 'LOW',
    title: 'Unusual Session Volume Anomaly (+35% vs baseline)',
    source: 'Anomaly Detection Engine',
    triggered_at: '2026-07-23 01:20:00 UTC',
    status: 'RESOLVED',
    assigned_to: 'Growth Team',
    metric_key: 'ACTIVE_USERS',
    details: 'Session count spike driven by viral referral marketing post.',
    slack_payload: JSON.stringify({ channel: "#growth-analytics", text: "INFO: Organic traffic spike verified." })
  }
];

export const LINEAGE_NODES: LineageNode[] = [
  { id: 'raw_payments', name: 'payments.csv', type: 'Raw Dataset', owner: 'Finance Ingestion', status: 'OK', record_count: 150, freshness_mins: 8 },
  { id: 'raw_applications', name: 'applications.csv', type: 'Raw Dataset', owner: 'Applicant Gateway', status: 'OK', record_count: 500, freshness_mins: 2 },
  { id: 'raw_sessions', name: 'sessions.csv', type: 'Raw Dataset', owner: 'Web Analytics Log', status: 'OK', record_count: 600, freshness_mins: 1 },
  { id: 'raw_system_logs', name: 'system_logs.csv', type: 'Raw Dataset', owner: 'SRE Telemetry', status: 'OK', record_count: 800, freshness_mins: 1 },
  { id: 'raw_performance_logs', name: 'performance_logs.csv', type: 'Raw Dataset', owner: 'APM Agent', status: 'OK', record_count: 300, freshness_mins: 1 },

  { id: 'stg_payments', name: 'stg_payments_cleansed', type: 'Transformation', owner: 'dbt Pipeline', status: 'OK' },
  { id: 'stg_applications', name: 'stg_applications_joined', type: 'Transformation', owner: 'dbt Pipeline', status: 'OK' },
  { id: 'stg_user_sessions', name: 'stg_user_sessions_agg', type: 'Transformation', owner: 'dbt Pipeline', status: 'OK' },
  { id: 'stg_logs', name: 'stg_system_logs_parsed', type: 'Transformation', owner: 'Logstash / Flink', status: 'OK' },

  { id: 'm_revenue', name: 'Metric: REVENUE', type: 'Metric Layer', owner: 'Finance Data', status: 'OK' },
  { id: 'm_conversion', name: 'Metric: CONVERSION_RATE', type: 'Metric Layer', owner: 'Product Analytics', status: 'OK' },
  { id: 'm_dau', name: 'Metric: DAU / MAU', type: 'Metric Layer', owner: 'Core Identity', status: 'OK' },
  { id: 'm_error_rate', name: 'Metric: ERROR_RATE', type: 'Metric Layer', owner: 'SRE Lead', status: 'OK' },
  { id: 'm_latency', name: 'Metric: LATENCY_P95', type: 'Metric Layer', owner: 'APM Team', status: 'WARN' },

  { id: 'dash_executive', name: 'Executive Dashboard', type: 'Dashboard View', owner: 'C-Suite Ops', status: 'OK' },
  { id: 'dash_quality', name: 'Data Quality Portal', type: 'Dashboard View', owner: 'Data Governance', status: 'OK' },
  { id: 'dash_slo', name: 'SLO & Error Budget Board', type: 'Dashboard View', owner: 'SRE Pager', status: 'OK' }
];

export const LINEAGE_EDGES: LineageEdge[] = [
  { from: 'raw_payments', to: 'stg_payments' },
  { from: 'stg_payments', to: 'm_revenue' },
  { from: 'm_revenue', to: 'dash_executive' },

  { from: 'raw_applications', to: 'stg_applications' },
  { from: 'raw_sessions', to: 'stg_user_sessions' },
  { from: 'stg_applications', to: 'm_conversion' },
  { from: 'stg_user_sessions', to: 'm_conversion' },
  { from: 'stg_user_sessions', to: 'm_dau' },
  { from: 'm_conversion', to: 'dash_executive' },
  { from: 'm_dau', to: 'dash_executive' },

  { from: 'raw_system_logs', to: 'stg_logs' },
  { from: 'stg_logs', to: 'm_error_rate' },
  { from: 'm_error_rate', to: 'dash_executive' },
  { from: 'm_error_rate', to: 'dash_slo' },

  { from: 'raw_performance_logs', to: 'm_latency' },
  { from: 'm_latency', to: 'dash_slo' }
];

export const SYSTEM_LOGS_SAMPLE: SystemLog[] = Array.from({ length: 15 }, (_, i) => ({
  log_id: `LOG-${(100 + i)}`,
  timestamp: new Date(Date.now() - i * 180000).toISOString().replace('T', ' ').substring(0, 19),
  service_name: ['auth-service', 'job-engine', 'application-gateway', 'payment-service', 'analytics-pipeline'][i % 5],
  level: i === 2 ? 'ERROR' : (i % 4 === 0 ? 'WARN' : 'INFO'),
  message: i === 2 ? 'Failed database lock on /api/v1/applications' : `Successfully processed request in ${20 + i * 12}ms`,
  response_time_ms: i === 2 ? 1420 : 20 + i * 12,
  status_code: i === 2 ? 500 : 200
}));

export const TEST_SUITE_DATA: TestResult[] = [
  { id: 'T-01', name: 'Metric Engine: Single Source of Truth Parity', category: 'Metric', status: 'PASSED', duration_ms: 12, message: 'All 18 metrics computed cleanly without formula duplication.' },
  { id: 'T-02', name: 'Data Quality: Freshness Lag Assertion (< 12 hrs)', category: 'Freshness', status: 'PASSED', duration_ms: 8, message: 'Max dataset freshness lag observed: 8.2 hours.' },
  { id: 'T-03', name: 'Data Quality: Null Cell Threshold (< 5.0%)', category: 'Quality', status: 'PASSED', duration_ms: 15, message: 'Overall null ratio across schema: 0.8%.' },
  { id: 'T-04', name: 'Data Quality: Primary Key Uniqueness (100%)', category: 'Uniqueness', status: 'PASSED', duration_ms: 6, message: 'Zero primary key collisions across 9 tables.' },
  { id: 'T-05', name: 'Lineage DAG: Truncated Path Validation', category: 'Lineage', status: 'PASSED', duration_ms: 4, message: 'All metric nodes properly linked from raw landing to dashboard cards.' },
  { id: 'T-06', name: 'SLO Engine: Error Budget Burn Rate Velocity', category: 'Alert', status: 'PASSED', duration_ms: 9, message: 'Burn rate remains below 1.0x velocity threshold.' },
  { id: 'T-07', name: 'Alert Dispatcher: Webhook Schema Verification', category: 'Alert', status: 'PASSED', duration_ms: 11, message: 'Mock Slack and PagerDuty payloads formatted correctly.' }
];
