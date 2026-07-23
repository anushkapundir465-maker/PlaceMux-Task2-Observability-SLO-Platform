"""
Data & Metric Lineage Graph Engine for PlaceMux
Traces Raw CSV Data Sources -> Staging ETL -> Semantic Metric Layer -> Dashboard UI Nodes.
"""

class LineageTracker:
    def __init__(self):
        self.nodes = [
            {"id": "raw_payments", "name": "payments.csv", "type": "Raw Dataset", "owner": "Finance Ingestion"},
            {"id": "raw_applications", "name": "applications.csv", "type": "Raw Dataset", "owner": "Applicant Gateway"},
            {"id": "raw_sessions", "name": "sessions.csv", "type": "Raw Dataset", "owner": "Web Analytics Log"},
            {"id": "raw_system_logs", "name": "system_logs.csv", "type": "Raw Dataset", "owner": "SRE Telemetry"},
            {"id": "raw_performance_logs", "name": "performance_logs.csv", "type": "Raw Dataset", "owner": "APM Agent"},

            {"id": "stg_payments", "name": "stg_payments_cleansed", "type": "Transformation", "owner": "dbt Pipeline"},
            {"id": "stg_applications", "name": "stg_applications_joined", "type": "Transformation", "owner": "dbt Pipeline"},
            {"id": "stg_user_sessions", "name": "stg_user_sessions_agg", "type": "Transformation", "owner": "dbt Pipeline"},
            {"id": "stg_logs", "name": "stg_system_logs_parsed", "type": "Transformation", "owner": "Logstash / Flink"},

            {"id": "m_revenue", "name": "Metric: REVENUE", "type": "Metric Layer", "owner": "Finance Data"},
            {"id": "m_conversion", "name": "Metric: CONVERSION_RATE", "type": "Metric Layer", "owner": "Product Analytics"},
            {"id": "m_dau", "name": "Metric: DAU / MAU", "type": "Metric Layer", "owner": "Core Identity"},
            {"id": "m_error_rate", "name": "Metric: ERROR_RATE", "type": "Metric Layer", "owner": "SRE Lead"},
            {"id": "m_latency", "name": "Metric: LATENCY_P95", "type": "Metric Layer", "owner": "APM Team"},

            {"id": "dash_executive", "name": "Executive Dashboard", "type": "Dashboard View", "owner": "C-Suite Ops"},
            {"id": "dash_quality", "name": "Data Quality Portal", "type": "Dashboard View", "owner": "Data Governance"},
            {"id": "dash_slo", "name": "SLO & Error Budget Board", "type": "Dashboard View", "owner": "SRE Pager"}
        ]

        self.edges = [
            ("raw_payments", "stg_payments"),
            ("stg_payments", "m_revenue"),
            ("m_revenue", "dash_executive"),

            ("raw_applications", "stg_applications"),
            ("raw_sessions", "stg_user_sessions"),
            ("stg_applications", "m_conversion"),
            ("stg_user_sessions", "m_conversion"),
            ("stg_user_sessions", "m_dau"),
            ("m_conversion", "dash_executive"),
            ("m_dau", "dash_executive"),

            ("raw_system_logs", "stg_logs"),
            ("stg_logs", "m_error_rate"),
            ("m_error_rate", "dash_executive"),
            ("m_error_rate", "dash_slo"),

            ("raw_performance_logs", "m_latency"),
            ("m_latency", "dash_slo")
        ]

    def get_full_lineage(self):
        return {"nodes": self.nodes, "edges": self.edges}

    def trace_upstream(self, node_id):
        upstream = []
        for src, dst in self.edges:
            if dst == node_id:
                upstream.append(src)
                upstream.extend(self.trace_upstream(src))
        return list(set(upstream))
