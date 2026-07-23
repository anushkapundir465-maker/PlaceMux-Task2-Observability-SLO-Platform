"""
Automated Unittest Suite for PlaceMux Semantic Metric Layer
"""

import unittest
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'Task-2-main')))

from metrics.metric_definitions import METRIC_CATALOG
from analytics.metric_engine import SemanticMetricEngine
from services.data_loader import DataLoader

class TestMetrics(unittest.TestCase):
    def test_metric_catalog_completeness(self):
        self.assertGreaterEqual(len(METRIC_CATALOG), 15)
        for key, meta in METRIC_CATALOG.items():
            self.assertIn("name", meta)
            self.assertIn("formula", meta)
            self.assertIn("owner", meta)
            self.assertIn("raw_source", meta)
            self.assertIn("business_decision", meta)

    def test_semantic_metric_engine_calculation(self):
        loader = DataLoader("data")
        datasets = loader.load_all()
        engine = SemanticMetricEngine(datasets)
        results = engine.calculate_all()

        self.assertIn("REVENUE", results)
        self.assertGreaterEqual(results["REVENUE"]["value"], 0.0)
        self.assertIn("ERROR_RATE", results)
        self.assertTrue(0.0 <= results["ERROR_RATE"]["value"] <= 100.0)
        self.assertIn("CONVERSION_RATE", results)
        self.assertGreaterEqual(results["CONVERSION_RATE"]["value"], 0.0)

if __name__ == "__main__":
    unittest.main()
