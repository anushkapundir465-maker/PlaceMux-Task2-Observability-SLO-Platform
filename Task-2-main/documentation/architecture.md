# PlaceMux Phase 3 Platform Architecture

## System Topography & Data Flow
The PlaceMux Phase 3 Observability Platform is engineered following an Event-Driven, Decoupled Semantic Architecture.

```
+-------------------+      +-------------------+      +----------------------+
| Ingestion Layer   | ---> | Data Quality Engine| ---> | Semantic Metric Layer|
| (Raw CSV / Kafka) |      | (Validator.py)    |      | (Metric Engine)      |
+-------------------+      +-------------------+      +----------------------+
                                     |                           |
                                     v                           v
                           +-------------------+      +----------------------+
                           | Alert Manager     |      | Interactive Streamlit|
                           | & SLO Engine      |      | & React Dashboard    |
                           +-------------------+      +----------------------+
```

### Core Architecture Components
1. **Data Ingestion Engine (`services/data_loader.py`)**: Handles streaming or batch CSV imports for users, jobs, applications, payments, companies, sessions, system logs, performance logs, and metric events.
2. **Data Quality Inspector (`quality/validator.py`)**: Executes 10 concurrent assertion checks across freshness, volume, null %, duplicates, uniqueness, referential integrity, completeness, timestamp validity, non-negative bounds, and outlier detection.
3. **Semantic Metric Engine (`analytics/metric_engine.py`)**: Serves as the single source of truth for all business and operational KPIs, preventing divergent metric logic.
4. **SLO & Error Budget Tracker (`observability/error_budget_engine.py`)**: Continuously computes 28-day and 7-day budget depletion rates, alerting before SLO exhaustion occurs.
5. **Interactive Lineage Tracer (`observability/lineage_tracker.py`)**: Maintains a directed acyclic graph (DAG) tracing data from raw landing down to dashboard view cards.
