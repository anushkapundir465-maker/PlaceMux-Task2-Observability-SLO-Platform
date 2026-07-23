"""
PlaceMux Phase 3 Task 2 - Main CLI Application & Entry Point
Executes metrics, quality validation, SLO evaluation, and outputs terminal summary reports.
"""

import sys
import os
import json

from services.data_loader import DataLoader
from analytics.metric_engine import SemanticMetricEngine
from quality.validator import DataQualityValidator
from observability.error_budget_engine import ErrorBudgetEngine
from alerts.alert_manager import AlertManager

def run_pipeline():
    print("==================================================")
    print("   PlaceMux Phase 3 Observability Platform CLI")
    print("==================================================")
    
    loader = DataLoader("data")
    datasets = loader.load_all()
    print(f"[+] Loaded {len(datasets)} datasets.")

    print("\n[+] Calculating Semantic Metrics...")
    metric_engine = SemanticMetricEngine(datasets)
    metrics = metric_engine.calculate_all()
    for k, v in list(metrics.items())[:5]:
        print(f"    - {v['name']}: {v['value']} {v['unit']}")

    print("\n[+] Running Automated Data Quality Suite...")
    validator = DataQualityValidator(datasets)
    quality_results = validator.run_all_checks()
    passed = sum(1 for r in quality_results if r["status"] == "PASS")
    print(f"    - Quality Score: {passed}/{len(quality_results)} checks passed ({round(passed/len(quality_results)*100, 1)}%).")

    print("\n[+] Evaluating SLO & Error Budgets...")
    slo_engine = ErrorBudgetEngine()
    slos = slo_engine.get_summary()
    for s in slos:
        print(f"    - {s['slo_name']}: Target {s['target']} | SLI {s['current_sli']} | Budget Remaining: {s['remaining_budget_pct']}%")

    print("\n[+] Checking Active System Alerts...")
    alert_mgr = AlertManager()
    alerts = alert_mgr.get_all_alerts()
    active_cnt = sum(1 for a in alerts if a["status"] == "ACTIVE")
    print(f"    - Active Alerts: {active_cnt} critical/high issues.")

    print("\n==================================================")
    print("   Pipeline Execution Completed Successfully!")
    print("==================================================")

if __name__ == "__main__":
    run_pipeline()
