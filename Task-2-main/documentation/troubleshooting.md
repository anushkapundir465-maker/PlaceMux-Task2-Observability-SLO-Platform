# Troubleshooting Guide

## Common Operational Issues & Solutions

### Issue 1: Missing CSV Datasets
- **Symptom**: Warning "Dataset empty or missing" on dashboard.
- **Solution**: Run `python3 data_generator.py` from the project root directory to regenerate all 9 core CSV files.

### Issue 2: Streamlit Port Conflict
- **Symptom**: `Error: Could not bind to port 8501`.
- **Solution**: Execute Streamlit on custom port 3000 or pass `--server.port 3000`:
  ```bash
  python3 -m streamlit run dashboard.py --server.port 3000 --server.address 0.0.0.0
  ```

### Issue 3: PyTest Import Errors
- **Symptom**: `ModuleNotFoundError: No module named 'analytics'`.
- **Solution**: Ensure `PYTHONPATH=.` is set before running pytest:
  ```bash
  PYTHONPATH=. pytest tests/ -v
  ```
