"""
Alert Management Engine for PlaceMux
Defines severity levels, active incidents, mock notification webhooks, and acknowledgement status.
"""

from datetime import datetime, timedelta

class AlertManager:
    def __init__(self):
        now = datetime.now()
        self.alerts = [
            {
                "id": "ALT-9041",
                "severity": "CRITICAL",
                "title": "API P95 Latency Spike on /api/v1/applications",
                "source": "APM Performance Monitor",
                "triggered_at": (now - timedelta(minutes=14)).strftime("%Y-%m-%d %H:%M:%S"),
                "status": "ACTIVE",
                "assigned_to": "On-Call SRE (Alex M.)",
                "metric_key": "LATENCY_P95",
                "details": "P95 latency exceeded 450ms threshold (measured: 512ms over 5m window)."
            },
            {
                "id": "ALT-9038",
                "severity": "HIGH",
                "title": "Stale Data Pipeline: payments.csv",
                "source": "Data Freshness Monitor",
                "triggered_at": (now - timedelta(minutes=42)).strftime("%Y-%m-%d %H:%M:%S"),
                "status": "ACKNOWLEDGED",
                "assigned_to": "Data Ops (Elena R.)",
                "metric_key": "FRESHNESS",
                "details": "No new records ingested into payments table for > 45 minutes."
            },
            {
                "id": "ALT-9022",
                "severity": "MEDIUM",
                "title": "Null Value Ratio Spike in applications.csv (screening_score)",
                "source": "Data Quality Inspector",
                "triggered_at": (now - timedelta(hours=3)).strftime("%Y-%m-%d %H:%M:%S"),
                "status": "RESOLVED",
                "assigned_to": "Analytics Eng (David K.)",
                "metric_key": "NULL_PERCENTAGE",
                "details": "Null ratio reached 4.8% due to missing LLM screening model output."
            },
            {
                "id": "ALT-9015",
                "severity": "LOW",
                "title": "Unusual Session Volume Anomaly (+35% vs baseline)",
                "source": "Anomaly Detection Engine",
                "triggered_at": (now - timedelta(hours=8)).strftime("%Y-%m-%d %H:%M:%S"),
                "status": "RESOLVED",
                "assigned_to": "Growth Team",
                "metric_key": "ACTIVE_USERS",
                "details": "Session count spike driven by organic TechCrunch referral campaign."
            }
        ]

    def get_all_alerts(self):
        return self.alerts

    def acknowledge_alert(self, alert_id):
        for a in self.alerts:
            if a["id"] == alert_id:
                a["status"] = "ACKNOWLEDGED"
                return True
        return False

    def resolve_alert(self, alert_id):
        for a in self.alerts:
            if a["id"] == alert_id:
                a["status"] = "RESOLVED"
                return True
        return False
