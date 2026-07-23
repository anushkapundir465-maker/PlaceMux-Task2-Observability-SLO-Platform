"""
PlaceMux Phase 3 - Task 2 Configuration Module
Provides centralized application parameters, threshold configs, and environment setup.
"""

import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
REPORTS_DIR = os.path.join(BASE_DIR, "reports")
DOCS_DIR = os.path.join(BASE_DIR, "documentation")

APP_NAME = "PlaceMux Observability & SLO Platform"
APP_VERSION = "3.2.0-PROD"
ENVIRONMENT = os.getenv("ENVIRONMENT", "Production")

# SLO Targets & Baselines
SLO_CONFIG = {
    "availability": {"target": 99.9, "window_days": 28, "unit": "%"},
    "latency_p95": {"target": 250.0, "window_days": 28, "unit": "ms"},
    "data_freshness": {"target": 15.0, "window_days": 28, "unit": "minutes"},
    "quality_pass_rate": {"target": 98.0, "window_days": 28, "unit": "%"},
    "error_rate": {"target": 0.1, "window_days": 28, "unit": "%"}
}

# Alert Thresholds
ALERT_THRESHOLDS = {
    "critical_error_rate": 2.0,      # %
    "high_latency_p95": 500.0,       # ms
    "stale_data_minutes": 60,        # mins
    "max_null_percentage": 5.0,      # %
    "max_duplicate_rate": 0.5        # %
}

# Notification Channels (Mock endpoints)
NOTIFICATION_CHANNELS = {
    "slack_webhook": "https://hooks.slack.com/services/T00/B00/PLACEMUX_OBSERVABILITY",
    "pagerduty_key": "pd_live_placemux_obs_key_9942",
    "email_group": "data-sre-alerts@placemux.internal"
}
