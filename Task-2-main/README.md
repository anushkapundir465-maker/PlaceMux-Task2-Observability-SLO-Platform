# PlaceMux Phase 3 (Sprint A - Scale & Reliability)
## Task 2 – Observability Deep-Dive, SLOs & Error Budgets

Welcome to the **PlaceMux Enterprise Analytics & Observability Engine**. This platform provides end-to-end data observability, semantic metric definitions, automated data quality testing, interactive data lineage tracing, real-time alert dispatching, and SLO/Error Budget tracking.

---

### 🚀 Quick Start Instructions

1. **Environment Setup**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Run Data Generator (Optional)**:
   ```bash
   python3 data_generator.py
   ```

3. **Launch Streamlit Dashboard**:
   ```bash
   python3 -m streamlit run dashboard.py
   ```

4. **Execute Automated Test Suite**:
   ```bash
   pytest tests/ -v
   ```

---

### 🏛 Architecture Overview & Key Modules

- **Semantic Metric Layer (`analytics/metric_engine.py`, `metrics/metric_definitions.py`)**: Centralized single-source-of-truth definitions for Revenue, Conversion Rate, DAU, MAU, Latency, Freshness, and SLA Compliance.
- **Data Quality Framework (`quality/validator.py`)**: Automated validations checking Freshness, Volume, Nulls, Duplicates, Uniqueness, Schema, and Referential Integrity.
- **SLO & Error Budget Engine (`observability/error_budget_engine.py`)**: Calculates 28-day & 7-day budget depletion rates, burn rates, and remaining allowances.
- **Interactive Lineage Tracker (`observability/lineage_tracker.py`)**: Full DAG mapping from Raw Ingestion → Staging Transformations → Metric Aggregations → Dashboard Visuals.
- **Alert Management Hub (`alerts/alert_manager.py`)**: Real-time rule-based alerting across Critical, High, Medium, and Low severity tiers with Slack/Email mock dispatchers.

---

### 📊 Metric Layer Architecture
Every metric is cataloged with:
- Business Purpose & Decision Target
- Mathematical Formula & Raw Tables
- Refresh SLA & Confidence Score
- Upstream Dependencies & Validation Rules
