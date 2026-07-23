# PlaceMux Phase 3 Demo Guide

## Step-by-Step Demo Flow for Evaluators

1. **Executive Dashboard Walkthrough**:
   - Navigate to the Executive Dashboard.
   - Observe the global System Health Score (98.4%), Freshness Score, Quality Score, and SLA Compliance.
   - Review top KPI cards for Revenue ($148.5k), Conversion Rate (83.3%), P95 Latency (185.4ms), and Active Alerts (4).

2. **Semantic Metric Layer Inspection**:
   - Click on the Semantic Metric Layer view.
   - Filter metrics by category (Financial, Product, Reliability, Observability).
   - Click on `REVENUE` or `CONVERSION_RATE` to expand detailed formulas, raw sources, refresh SLAs, and business decisions.

3. **Automated Data Quality Audit**:
   - Open the Data Quality page.
   - Review PASS/FAIL badges across Freshness, Volume, Nulls, Duplicates, Uniqueness, and Referential Integrity.
   - Check column-level completeness metrics.

4. **SLO & Error Budget Deep-Dive**:
   - Access the SLO & Error Budget tab.
   - Inspect 28-day vs 7-day windows.
   - Examine remaining budget % (e.g. API Availability 76.0% budget remaining, 0.24x burn rate).

5. **Interactive Data Lineage DAG**:
   - Navigate to Data Lineage.
   - Click on nodes in the DAG graph (e.g., `payments.csv` -> `stg_payments_cleansed` -> `Metric: REVENUE` -> `Executive Dashboard`).

6. **Alert Management & Mock Triggers**:
   - Open Alert Management.
   - Test acknowledging or resolving an active CRITICAL or HIGH severity incident.
