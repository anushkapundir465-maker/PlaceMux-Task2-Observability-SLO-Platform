"""
Data Loader Service for PlaceMux
Supports both pandas DataFrame loading and pure Python dict/csv loading.
"""

import os
import csv

class DataLoader:
    def __init__(self, data_path="data"):
        self.data_path = data_path

    def load_all(self):
        files = [
            "users.csv", "jobs.csv", "applications.csv", "payments.csv",
            "companies.csv", "sessions.csv", "system_logs.csv",
            "performance_logs.csv", "metric_events.csv"
        ]

        loaded = {}
        for fname in files:
            fpath = os.path.join(self.data_path, fname)
            if not os.path.exists(fpath):
                fpath = os.path.join("Task-2-main", "data", fname)

            rows = []
            if os.path.exists(fpath):
                try:
                    with open(fpath, "r", encoding="utf-8") as f:
                        reader = csv.DictReader(f)
                        rows = list(reader)
                except Exception:
                    rows = []
            loaded[fname] = rows

        return loaded
