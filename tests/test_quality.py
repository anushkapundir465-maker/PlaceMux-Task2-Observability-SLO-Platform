"""
Automated Unittest Suite for Data Quality Engine
"""

import unittest
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'Task-2-main')))

from quality.validator import DataQualityValidator
from services.data_loader import DataLoader

class TestQuality(unittest.TestCase):
    def test_data_quality_checks(self):
        loader = DataLoader("data")
        datasets = loader.load_all()
        validator = DataQualityValidator(datasets)
        results = validator.run_all_checks()

        self.assertGreater(len(results), 0)
        statuses = [r["status"] for r in results]
        self.assertIn("PASS", statuses)
        
        check_types = set(r["check_type"] for r in results)
        self.assertIn("Freshness", check_types)
        self.assertIn("Null Values", check_types)
        self.assertIn("Duplicate Rows", check_types)

if __name__ == "__main__":
    unittest.main()
