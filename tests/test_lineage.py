"""
Automated Unittest Suite for Lineage, SLO and Alert Engine
"""

import unittest
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'Task-2-main')))

from observability.lineage_tracker import LineageTracker
from observability.error_budget_engine import ErrorBudgetEngine
from alerts.alert_manager import AlertManager

class TestObservability(unittest.TestCase):
    def test_lineage_tracker(self):
        tracker = LineageTracker()
        lineage = tracker.get_full_lineage()
        self.assertGreaterEqual(len(lineage["nodes"]), 10)
        self.assertGreaterEqual(len(lineage["edges"]), 8)

    def test_error_budget_engine(self):
        engine = ErrorBudgetEngine()
        summary = engine.get_summary()
        self.assertGreaterEqual(len(summary), 4)
        for slo in summary:
            self.assertIn("slo_name", slo)
            self.assertIn("remaining_budget_pct", slo)
            self.assertTrue(0.0 <= slo["remaining_budget_pct"] <= 100.0)

    def test_alert_manager(self):
        manager = AlertManager()
        alerts = manager.get_all_alerts()
        self.assertGreaterEqual(len(alerts), 3)
        self.assertIn(alerts[0]["status"], ["ACTIVE", "ACKNOWLEDGED", "RESOLVED"])
        
        first_id = alerts[0]["id"]
        manager.acknowledge_alert(first_id)
        self.assertEqual(manager.get_all_alerts()[0]["status"], "ACKNOWLEDGED")

if __name__ == "__main__":
    unittest.main()
