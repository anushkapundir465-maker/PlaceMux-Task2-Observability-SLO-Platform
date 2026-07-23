# PlaceMux Searchable Metric Dictionary

| Metric Key | Metric Name | Category | Formula | Raw Source Table | Refresh SLA | Owner | Confidence |
|------------|-------------|----------|---------|------------------|-------------|-------|------------|
| REVENUE | Total Platform Revenue | Financial | SUM(payments.amount WHERE status='Completed') | payments.csv | 5 Mins | Finance | 99.8% |
| APPLICATIONS_COUNT | Total Job Applications | Product | COUNT(applications.application_id) | applications.csv | Real-time | Candidate Engagement | 100% |
| CONVERSION_RATE | Application Conversion Rate | Product | (Applications / Sessions) * 100 | applications, sessions | Hourly | Growth Analytics | 98.5% |
| ACCEPTANCE_RATE | Candidate Acceptance Rate | Talent | (Accepted Apps / Total Apps) * 100 | applications.csv | Daily | Talent Matching | 99.0% |
| ACTIVE_USERS | Active Platform Users | Engagement | COUNT(DISTINCT user_id) | sessions.csv | 15 Mins | Core Identity | 99.5% |
| DAU | Daily Active Users | Engagement | COUNT(DISTINCT user_id past 24h) | sessions.csv | Hourly | Core Platform | 100% |
| MAU | Monthly Active Users | Engagement | COUNT(DISTINCT user_id past 30d) | sessions.csv | Daily | Core Platform | 100% |
| RETENTION | 30-Day User Retention | Retention | (Day30_Users / Day0_Users) * 100 | sessions, users | Daily | Customer Success | 96.0% |
| CHURN | Monthly Customer Churn | Retention | (Cancelled_Companies / Total_Companies) * 100 | companies, payments | Daily | RevOps | 99.0% |
| ERROR_RATE | System API Error Rate | Reliability | (5xx Logs / Total Logs) * 100 | system_logs.csv | 1 Min | SRE Team | 100% |
| SUCCESS_RATE | Pipeline Success Rate | Reliability | 100 - ERROR_RATE | system_logs.csv | 5 Mins | Data Eng | 100% |
| LATENCY_P95 | API Latency (P95) | Performance | PERCENTILE_CONT(0.95)(response_time_ms) | performance_logs.csv | 1 Min | Backend Eng | 99.2% |
| AVAILABILITY | Service Availability | Reliability | ((Total_Mins - Down_Mins) / Total_Mins)*100 | system_logs.csv | Continuous | SRE Team | 99.9% |
| SLA_COMPLIANCE | Pipeline SLA Compliance | Observability | (Pipelines_Met_SLA / Total) * 100 | performance_logs.csv | 15 Mins | Data Eng Lead | 99.5% |
| FRESHNESS | Data Freshness Lag | Observability | TIMESTAMPDIFF(MINUTE, MAX(ts), NOW()) | All Tables | 5 Mins | Analytics Eng | 100% |
| COMPLETENESS | Record Completeness | Quality | ((Total_Cells - Nulls) / Total) * 100 | All Tables | Hourly | Data Governance | 99.8% |
| UNIQUENESS | Primary Key Uniqueness | Quality | (DISTINCT PK / Total PK) * 100 | All Tables | Hourly | Data Architecture | 100% |
| NULL_PERCENTAGE | Null Field Ratio | Quality | (Null_Cells / Total_Cells) * 100 | All Tables | Hourly | Data Engineering | 99.9% |
