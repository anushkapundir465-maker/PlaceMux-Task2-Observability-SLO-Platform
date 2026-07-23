"""
Error Budget & SLO Engine for PlaceMux
Calculates SLI target compliance, remaining error budgets, and 28-day / 7-day burn rates.
"""

class ErrorBudgetEngine:
    def __init__(self):
        self.slos = {
            "API Availability": {
                "target": 99.9,
                "current_sli": 99.94,
                "window": "28 Days",
                "unit": "%",
                "owner": "SRE Team",
                "total_budget_minutes": 40.32, # (100 - 99.9)% of 28 days
                "spent_budget_minutes": 9.68,
            },
            "P95 API Latency": {
                "target": 250.0,
                "current_sli": 185.4,
                "window": "28 Days",
                "unit": "ms",
                "owner": "Backend Platform",
                "total_budget_minutes": 100.0,
                "spent_budget_minutes": 18.2,
            },
            "Data Pipeline Freshness": {
                "target": 15.0,
                "current_sli": 11.2,
                "window": "7 Days",
                "unit": "minutes",
                "owner": "Data Engineering",
                "total_budget_minutes": 60.0,
                "spent_budget_minutes": 12.0,
            },
            "Data Quality Pass Rate": {
                "target": 98.0,
                "current_sli": 98.8,
                "window": "28 Days",
                "unit": "%",
                "owner": "Data Governance",
                "total_budget_minutes": 100.0,
                "spent_budget_minutes": 22.5,
            }
        }

    def get_summary(self):
        results = []
        for name, data in self.slos.items():
            remaining_pct = max(0.0, round(((data["total_budget_minutes"] - data["spent_budget_minutes"]) / data["total_budget_minutes"]) * 100.0, 2))
            burn_rate = round(data["spent_budget_minutes"] / (data["total_budget_minutes"] / 28.0), 2)
            
            if remaining_pct > 50.0:
                status = "HEALTHY"
            elif remaining_pct > 20.0:
                status = "WARNING"
            else:
                status = "EXHAUSTED"

            results.append({
                "slo_name": name,
                "target": f"{data['target']} {data['unit']}",
                "current_sli": f"{data['current_sli']} {data['unit']}",
                "window": data["window"],
                "remaining_budget_pct": remaining_pct,
                "burn_rate": burn_rate,
                "status": status,
                "owner": data["owner"]
            })
        return results
