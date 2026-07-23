# System Assumptions, Known Limitations & Future Roadmap

## Assumptions
- Primary timestamp formats across all ingestion sources follow standard ISO 8601 (`YYYY-MM-DD HH:MM:SS`).
- UTC timezone is enforced globally across database writers and log aggregators.
- Financial transactions are recorded strictly in USD ($).

## Known Limitations
- Current quality checks run synchronously on dataset batch load rather than streaming via Apache Flink.
- Mock notification webhooks simulate Slack and PagerDuty payloads without requiring external live API secrets.

## Future Roadmap & Scale Enhancements
1. **Streaming Anomaly Detection**: Upgrade from 3x IQR batch detection to online Isolation Forests using Kafka Streams.
2. **Automated Data Healing**: Implement dbt auto-retry jobs when freshness lags exceed thresholds.
3. **dbt Semantic Layer Integration**: Direct sync between metric definitions and dbt `semantic_models.yml`.
